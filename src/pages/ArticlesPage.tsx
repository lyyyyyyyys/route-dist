// import React from 'react';
// import { Link } from 'react-router-dom';
// import { Helmet } from 'react-helmet-async';
// import styles from './Pages.module.css';
// import { getArticles } from '../data/articles';

// const ArticlesPage: React.FC = () => {
//   const articles = getArticles();

//   return (
//     <>
//       <Helmet>
//         <title>所有文章 | 我的技术博客</title>
//         <meta name="description" content="全部技术文章列表，涵盖JavaScript、CSS、React等主题。" />
//       </Helmet>
//       <div className={styles.page}>
//         <h1 className={styles.pageTitle}>文章列表</h1>
//         {articles.map(article => (
//           <article key={article.id} className={styles.articleCard}>
//             <h2><Link to={`/articles/${article.id}`}>{article.title}</Link></h2>
//             <div className={styles.meta}>{article.date} · {article.author}</div>
//             <p>{article.summary || article.contentSections[0]?.text.substring(0, 120)}</p>
//             <Link to={`/articles/${article.id}`} className={styles.readMore}>阅读全文</Link>
//           </article>
//         ))}
//       </div>
//     </>
//   );
// };

// export default ArticlesPage;


import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import styles from './Pages.module.css';
import { getArticles } from '../data/articles';

const ArticlesPage: React.FC = () => {
  // 获取全部文章（你原来的数据完全不动）
  const allArticles = getArticles();

  // ========== 分页核心TS代码 ==========
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 5; // 一页显示5篇（和你页面高度刚好匹配）
  const totalPages = Math.ceil(allArticles.length / pageSize);

  // 计算当前页要展示的文章
  const startIndex = (currentPage - 1) * pageSize;
  const currentArticles = allArticles.slice(startIndex, startIndex + pageSize);

  // 切换页码函数
  const changePage = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return;
    setCurrentPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' }); // 切换页码回到顶部
  };

  return (
    <>
      <Helmet>
        <title>所有文章 | 我的技术博客</title>
        <meta name="description" content="全部技术文章列表，涵盖JavaScript、CSS、React等主题。" />
      </Helmet>
      <div className={styles.page}>
        <h1 className={styles.pageTitle}>文章列表</h1>

        {/* 👇 只渲染当前页的文章（你原来的卡片结构完全不变！） */}
        {currentArticles.map((article) => (
          <article key={article.id} className={styles.articleCard}>
            <h2><Link to={`/articles/${article.id}`}>{article.title}</Link></h2>
            <div className={styles.meta}>{article.date} · {article.author}</div>
            <p>{article.summary || article.contentSections[0]?.text.substring(0, 120)}...</p>
            <Link to={`/articles/${article.id}`} className={styles.readMore}>阅读全文</Link>
          </article>
        ))}

        {/* 👇 底部新增分页按钮区域 */}
        {totalPages > 1 && (
          <div className={styles.pagination}>
            <button 
              onClick={() => changePage(currentPage - 1)} 
              disabled={currentPage === 1}
            >
              上一页
            </button>

            {/* 自动生成所有页码 */}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                className={currentPage === page ? styles.activePage : ''}
                onClick={() => changePage(page)}
              >
                {page}
              </button>
            ))}

            <button 
              onClick={() => changePage(currentPage + 1)} 
              disabled={currentPage === totalPages}
            >
              下一页
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default ArticlesPage;