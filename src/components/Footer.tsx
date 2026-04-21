import React from 'react';
import styles from './Footer.module.css';
import iconWechat from '../assets/icon-wechat.png';
import iconBilibili from '../assets/icon-bilibili.png';
import iconGithub from '../assets/icon-github.png';

import qrcodeWechat from '../assets/wechat-qrcode.png';
import qrcodeBilibili from '../assets/bilibili-qrcode.png';
import qrcodeGithub from '../assets/bilibili-qrcode.png';

const Footer: React.FC = () => {
  return (
    <footer className={`${styles.footer} ${styles.globalTransparent}`}>
      {/* 社交图标：微信 + B站 + Github 【图片图标版】 */}
      <div className={styles.socialGroup}>
        {/* 微信 图片图标 */}
        <div className={styles.socialItem}>
          <img className={styles.socialIcon} src={iconWechat} alt="微信"/>
          <div className={styles.qrcodePopup}>
            <img src={qrcodeWechat} alt="微信二维码"/>
            <span>微信添加好友</span>
          </div>
        </div>

        {/* B站bilibili 图片图标 */}
        <div className={styles.socialItem}>
          <img className={styles.socialIcon} src={iconBilibili} alt="B站"/>
          <div className={styles.qrcodePopup}>
            <img src={qrcodeBilibili} alt="B站二维码"/>
            <span>B站主页关注</span>
          </div>
        </div>

        {/* Github 图片图标 */}
        <div className={styles.socialItem}>
          <img className={styles.socialIcon} src={iconGithub} alt="Github"/>
          <div className={styles.qrcodePopup}>
            <img src={qrcodeGithub} alt="Github二维码"/>
            <span>Github主页</span>
          </div>
        </div>
      </div>

      {/* 你原来完全不变的版权&条款 */}
      <p>&copy; 2026 我的技术博客. 保留所有权利。</p>
      <p>
        <a href="/privacy">隐私政策</a> | <a href="/terms">使用条款</a>
      </p>
    </footer>
  );
};

export default Footer;