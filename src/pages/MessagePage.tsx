import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
// ✅ 正确导入，不再爆红！和其他页面完全一致
import styles from './Pages.module.css';

// 留言数据类型
interface MessageItem {
  id: number;
  username: string;
  content: string;
  time: string;
}

const MessagePage: React.FC = () => {
  // 留言列表数据
  const [messageList, setMessageList] = useState<MessageItem[]>([
    {
      id: 1,
      username: '访客同学',
      content: '博主前端教程写得超级详细，学到很多知识！',
      time: '2026-04-21 14:30'
    }
  ]);

  // 提交留言方法
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <>
      <Helmet>
        <title>留言板 - 我的技术博客</title>
      </Helmet>

      <main className={styles.messagePage}>
        <h1 className={styles.messageTitle}>📝 留言板</h1>

        {/* 发布留言表单 */}
        <form className={styles.messageForm} onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="请输入你的昵称"
            className={styles.messageInput}
          />
          <textarea
            placeholder="请输入留言内容..."
            className={styles.messageTextarea}
          />
          <button type="submit" className={styles.messageBtn}>提交留言</button>
        </form>

        <h2 className={styles.messageListTitle}>全部留言 ({messageList.length})</h2>

        {/* 留言列表 */}
        <div>
          {messageList.map((msg) => (
            <div key={msg.id} className={styles.messageItem}>
              <div className={styles.messageItemHeader}>
                <span className={styles.messageNickname}>{msg.username}</span>
                <span className={styles.messageTime}>{msg.time}</span>
              </div>
              <p className={styles.messageContent}>{msg.content}</p>
            </div>
          ))}
        </div>
      </main>
    </>
  );
};

export default MessagePage;