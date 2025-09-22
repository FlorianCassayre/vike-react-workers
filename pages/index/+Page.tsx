import MyWorker from "./worker?worker";
import { useEffect } from 'react';

export default function Page() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const worker = new MyWorker();
    return () => worker.terminate();
  }, []);
  return <></>;
}
