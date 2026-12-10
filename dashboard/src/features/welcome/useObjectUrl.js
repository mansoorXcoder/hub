import { useEffect, useState } from 'react';

export function useObjectUrl(blob) {
  const [asset, setAsset] = useState(null);
  useEffect(() => {
    if (!blob) return undefined;
    const url = URL.createObjectURL(blob);
    setAsset({ blob, url });
    return () => URL.revokeObjectURL(url);
  }, [blob]);
  return blob && asset?.blob === blob ? asset.url : '';
}
