(() => {
  'use strict';
  const slug = new URLSearchParams(location.search).get('story');
  const story = Object.hasOwn(JOURNAL_STORIES, slug) ? JOURNAL_STORIES[slug] : null;
  if (!story) {
    document.getElementById('article-title').textContent='Article not found.';
    document.getElementById('article-cover').hidden=true;
    document.getElementById('article-excerpt').textContent='Return to The Journal to choose another article.';
    document.querySelector('.article-availability').hidden=true;
    return;
  }
  document.title=story.title+' — Alta®';
  document.getElementById('article-title').textContent=story.title;
  document.getElementById('article-meta').textContent=[story.category,story.date,story.readTime].join(' · ');
  const cover=document.getElementById('article-cover');cover.src='assets/'+story.image;cover.alt=story.alt;
  document.getElementById('article-excerpt').textContent=story.excerpt;
  const byline=document.getElementById('article-author');
  const avatar=document.createElement('img');avatar.src='assets/'+story.avatar;avatar.alt='';
  const author=document.createElement('div'),name=document.createElement('strong'),role=document.createElement('small');
  name.textContent=story.author;role.textContent=story.role+' · Alta®';author.append(name,role);byline.append(avatar,author);
})();
