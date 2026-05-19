import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    MP_SDK: any;
  }
}

export default function ViewerPage() {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const connectSDK = async () => {
      if (!iframeRef.current) return;

      try {
        const sdk = await window.MP_SDK.connect(
          iframeRef.current,
          'YOUR_SDK_KEY',
          '3.10'
        );

        console.log('Matterport SDK Connected');

        const modelData = await sdk.Model.getData();

        console.log(modelData);
      } catch (err) {
        console.error(err);
      }
    };

    connectSDK();
  }, []);

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
      }}
    >
      <iframe
        ref={iframeRef}
        width="100%"
        height="100%"
        frameBorder="0"
        allow="xr-spatial-tracking"
        allowFullScreen
        // src="https://my.matterport.com/show/?m=7twai2539fc4aa71xpe925i1b&play=1&qs=1"
        src="https://my.matterport.com/show/?m=SxQL3iGyoDo&play=1&qs=1"
      />
    </div>
  );
}