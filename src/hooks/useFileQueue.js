import { useCallback, useEffect, useRef, useState } from 'react';

let counter = 0;

function createLimiter(max) {
  let active = 0;
  const queue = [];
  const next = () => {
    if (active >= max || queue.length === 0) return;
    active += 1;
    const { fn, resolve, reject } = queue.shift();
    fn()
      .then(resolve, reject)
      .finally(() => {
        active -= 1;
        next();
      });
  };
  return (fn) =>
    new Promise((resolve, reject) => {
      queue.push({ fn, resolve, reject });
      next();
    });
}

export function useFileQueue(processor, concurrency = 2) {
  const [items, setItems] = useState([]);
  const itemsRef = useRef([]);
  itemsRef.current = items;
  const tokens = useRef(new Map());
  const limiter = useRef(null);
  if (!limiter.current) limiter.current = createLimiter(concurrency);

  const patch = useCallback((id, changes) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...changes } : i)));
  }, []);

  const run = useCallback(
    (item, options) => {
      const token = (tokens.current.get(item.id) || 0) + 1;
      tokens.current.set(item.id, token);
      patch(item.id, { status: 'processing', error: null });

      limiter.current(async () => {
        if (tokens.current.get(item.id) !== token) return;
        try {
          const result = await processor(item.file, options);
          if (tokens.current.get(item.id) !== token) return;
          patch(item.id, { status: 'done', result });
        } catch (e) {
          if (tokens.current.get(item.id) !== token) return;
          patch(item.id, { status: 'error', error: e?.message || 'Processing failed' });
        }
      });
    },
    [processor, patch]
  );

  const addFiles = useCallback(
    (files, options) => {
      const fresh = files.map((file) => ({
        id: `f${(counter += 1)}`,
        file,
        previewUrl: URL.createObjectURL(file),
        status: 'processing',
        result: null,
        error: null,
      }));
      setItems((prev) => [...prev, ...fresh]);
      fresh.forEach((item) => run(item, options));
    },
    [run]
  );

  const reprocessAll = useCallback(
    (options) => {
      itemsRef.current.forEach((item) => run(item, options));
    },
    [run]
  );

  const remove = useCallback((id) => {
    tokens.current.delete(id);
    setItems((prev) => {
      const target = prev.find((i) => i.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((i) => i.id !== id);
    });
  }, []);

  const reset = useCallback(() => {
    itemsRef.current.forEach((i) => URL.revokeObjectURL(i.previewUrl));
    tokens.current.clear();
    setItems([]);
  }, []);

  useEffect(
    () => () => {
      itemsRef.current.forEach((i) => URL.revokeObjectURL(i.previewUrl));
    },
    []
  );

  return { items, addFiles, reprocessAll, remove, reset };
}

export function useReprocessOnChange(options, reprocessAll, delay = 350) {
  useEffect(() => {
    const t = setTimeout(() => reprocessAll(options), delay);
    return () => clearTimeout(t);
  }, [options, reprocessAll, delay]);
}
