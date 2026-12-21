// サイト共通の動き：スマホのメニュー開閉と、記事のシェアボタン
(() => {
  // ---- スマホのメニュー開閉 ----
  const menuToggle = document.querySelector('.menu-toggle');
  const siteNav = document.getElementById('site-nav');

  const setMenuOpen = (isOpen) => {
    siteNav.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く');
    menuToggle.textContent = isOpen ? '✕' : '☰';
  };

  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', () => setMenuOpen(!siteNav.classList.contains('is-open')));
    // メニュー内のリンクを押したら閉じる（同じページ内の移動でも開きっぱなしにしない）
    siteNav.addEventListener('click', (e) => {
      if (e.target.closest('a')) setMenuOpen(false);
    });
  }

  // ---- 記事のシェアボタン ----
  const COPY_DONE_MS = 2000; // 「コピーしました」表示を出しておく時間
  const pageUrl = location.href.split('#')[0];
  const pageTitle = document.title;

  document.querySelectorAll('[data-share]').forEach((link) => {
    const type = link.dataset.share;

    if (type === 'x') {
      link.href = `https://twitter.com/intent/tweet?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(pageTitle)}`;
    } else if (type === 'line') {
      link.href = `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(pageUrl)}`;
    }

    if (type === 'x' || type === 'line') {
      link.target = '_blank';
      link.rel = 'noopener';
      return;
    }

    if (type === 'copy') {
      link.addEventListener('click', async (e) => {
        e.preventDefault();
        try {
          await navigator.clipboard.writeText(pageUrl);
          const originalText = link.textContent;
          const originalTitle = link.title;
          link.textContent = '✅';
          link.title = 'コピーしました';
          setTimeout(() => {
            link.textContent = originalText;
            link.title = originalTitle;
          }, COPY_DONE_MS);
        } catch {
          // コピーが使えないブラウザでは、URLを表示して手でコピーしてもらう
          window.prompt('このURLをコピーしてください', pageUrl);
        }
      });
    }
  });
})();
