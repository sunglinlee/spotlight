import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import { ArrowIcon, CtaBand } from '../components/ui';
import { articles, pages, photo } from '../data';
import { articlePath } from '../seo/schema.mjs';

const Block = ({ block }) => {
  switch (block.type) {
    case 'h2':
      return <h2>{block.text}</h2>;
    case 'ul':
      return (
        <ul>
          {block.items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol>
          {block.items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ol>
      );
    default:
      return <p>{block.text}</p>;
  }
};

const Article = () => {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug);
  if (!article) return <Navigate to="/knowledge" replace />;

  const others = articles.filter((a) => a.slug !== slug);
  const related = article.related && pages[article.related];

  return (
    <>
      <Seo path={articlePath(article)} />
      <article className="section section--paper">
        <div className="container container--narrow">
          <nav aria-label="麵包屑">
            <ol className="breadcrumb">
              <li>
                <Link to="/">首頁</Link>
              </li>
              <li>
                <Link to="/knowledge">保養知識</Link>
              </li>
              <li aria-current="page">{article.title}</li>
            </ol>
          </nav>
          <span className="eyebrow">Knowledge · 保養知識</span>
          <h1 className="article__title">{article.title}</h1>
          <p className="article__lead">{article.excerpt}</p>
          <img className="article__cover" src={photo(article.image)} alt="" />
          <div className="prose">
            {article.body.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>
          {related && (
            <p className="section-note">
              <Link className="text-link" to={article.related}>
                相關服務：{related.breadcrumb} <ArrowIcon />
              </Link>
            </p>
          )}
        </div>
      </article>

      {others.length > 0 && (
        <section className="section section--white">
          <div className="container container--narrow">
            <h2 className="article__more-title">延伸閱讀</h2>
            <ul className="article-list">
              {others.map((a) => (
                <li key={a.slug}>
                  <Link to={articlePath(a)}>
                    {a.title} <ArrowIcon />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
};

export default Article;
