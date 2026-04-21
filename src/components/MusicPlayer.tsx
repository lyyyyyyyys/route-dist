import { useEffect, useRef, useState } from 'react';
import styles from './MusicPlayer.module.css';

const MusicPlayer = () => {
  const [hover, setHover] = useState(false);
  const apRef = useRef<any>(null);

  useEffect(() => {
    // 加载 APlayer 样式
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdn.jsdelivr.net/npm/aplayer@1.10.1/dist/APlayer.min.css';
    document.head.appendChild(link);

    // 加载 APlayer JS
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/aplayer@1.10.1/dist/APlayer.min.js';
    script.onload = () => {
      // ========== 这里是【多首歌歌单】可以随便加！！==========
      const playlist = [
        {
          name: "起风了",
          artist: "买辣椒也用券",
          url: "https://music.163.com/song/media/outer/url?id=1314545626.mp3",
          cover: "https://p3-pc.music.byteace.com/obj/doubao-assets/music/cover1.jpg",
          lrc: ""
        },
        {
          name: "一路生花",
          artist: "温奕心",
          url: "https://music.163.com/song/media/outer/url?id=1816590275.mp3",
          cover: "https://p3-pc.music.byteace.com/obj/doubao-assets/music/cover2.jpg",
          lrc: ""
        },
        {
          name: "晚风",
          artist: "陈婧霏",
          url: "https://music.163.com/song/media/outer/url?id=1884918632.mp3",
          cover: "https://p3-pc.music.byteace.com/obj/doubao-assets/music/cover3.jpg",
          lrc: ""
        }
      ];

      // 初始化多首歌播放器
      apRef.current = new (window as any).APlayer({
        container: '#music-box',
        fixed: false,
        mini: true,
        autoplay: false,
        volume: 0.5,
        loop: 'all', // 全部循环播放
        order: 'list', // 按列表顺序播放
        audio: playlist // 多首歌歌单
      });
    };
    document.body.appendChild(script);
  }, []);

  return (
    <div
      className={`${styles.musicWrap} ${hover ? styles.show : ''}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* 右下角音乐图标 */}
      <div className={styles.musicIcon}>🎵</div>
      {/* 多首歌播放器 */}
      <div id="music-box" className={styles.musicPlayer}></div>
    </div>
  );
};

export default MusicPlayer;