import React from 'react';

// Apne video imports ka path same rakho jaise slider me use kiya hai
import softwareVideo from '../../../../assets/videos/software/software.mp4';
import audienceVideo from '../../../../assets/videos/software/Audience.mp4';
import robotVideo from '../../../../assets/videos/software/Robot.mp4';

export default function VideoPageTest() {
  return (
    <div style={{ background: '#000', padding: '20px', minHeight: '100vh' }}>
      <h1 style={{ color: '#fff' }}>Video Test Page</h1>

      <video
        src={softwareVideo}
        autoPlay
        muted
        loop
        controls
        width="300"
        style={{ margin: '10px' }}
      />
      <video
        src={audienceVideo}
        autoPlay
        muted
        loop
        controls
        width="300"
        style={{ margin: '10px' }}
      />
      <video
        src={robotVideo}
        autoPlay
        muted
        loop
        controls
        width="300"
        style={{ margin: '10px' }}
      />
    </div>
  );
}
