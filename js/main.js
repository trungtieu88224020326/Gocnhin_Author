document.addEventListener('DOMContentLoaded', function () {
    // 1. Sticky desktop main nav, desktop detail pinbar, mobile detail sticky header, and back-to-top buttons
    var wrapMainNav = document.getElementById('wrap-main-nav');
    var topHeader = document.querySelector('.vne-pc-view header.top-header');
    var topbarSticky = document.querySelector('.topbar-sticky.nav-sticky');
    var neoPin = document.querySelector('.neo-pin');
    var mobHeaderSticky = document.getElementById('header_sticky');
    var toTopBtns = document.querySelectorAll('#to_top, .mob_to_top');

    function handleScroll() {
        var scrollY = window.scrollY || document.documentElement.scrollTop;
        var headerHeight = topHeader ? topHeader.offsetHeight : 55;

        if (wrapMainNav) {
            wrapMainNav.classList.toggle('sticky', scrollY > headerHeight);
        }

        if (topbarSticky && neoPin) {
            var pinOffset = neoPin.getBoundingClientRect().top + scrollY;
            topbarSticky.classList.toggle('pin', scrollY > pinOffset + 120);
        }

        if (mobHeaderSticky) {
            mobHeaderSticky.classList.toggle('active', scrollY > 180);
        }

        toTopBtns.forEach(function (btn) {
            btn.style.display = scrollY > 400 ? 'flex' : 'none';
        });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // 2. Smooth scroll to top (desktop & mobile)
    toTopBtns.forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // 3. Mobile slide-out hamburger menu (#main_menu)
    document.querySelectorAll('.btn_control_menu').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            document.body.classList.toggle('show_main_menu');
        });
    });

    document.querySelectorAll('.close_main_menu, .mask-content').forEach(function (el) {
        el.addEventListener('click', function (e) {
            e.preventDefault();
            document.body.classList.remove('show_main_menu');
        });
    });

    // 4. Copy phone number on click in footer
    document.querySelectorAll('footer .phone-copy').forEach(function (link) {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            var phone = link.getAttribute('data-phone') || '';
            var tooltip = link.querySelector('.tooltip-copy');

            if (navigator.clipboard && phone) {
                navigator.clipboard.writeText(phone).catch(function () {});
            }
            if (tooltip) {
                var originalText = tooltip.textContent;
                tooltip.textContent = 'Đã sao chép';
                setTimeout(function () {
                    tooltip.textContent = originalText;
                }, 1500);
            }
        });
    });

    // 5. Follow author ("Quan tâm") toggle (synced across PC & Mobile)
    document.querySelectorAll('.btn-follow-author').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            var wrapper = btn.closest('.quantam');
            if (!wrapper) return;
            var nextActive = !wrapper.classList.contains('active');
            document.querySelectorAll('.quantam').forEach(function (q) {
                q.classList.toggle('active', nextActive);
                var label = q.querySelector('.btn-follow-author span');
                if (label) {
                    label.textContent = nextActive ? 'Đã quan tâm' : 'Quan tâm';
                }
            });
        });
    });

    // 6. Save article toggle (synced across PC & Mobile)
    document.querySelectorAll('.btn-save-article').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            var isSaved = !btn.classList.contains('saved');
            document.querySelectorAll('.btn-save-article').forEach(function (el) {
                el.classList.toggle('saved', isSaved);
                var label = el.querySelector('span');
                if (label) {
                    label.textContent = isSaved ? 'Đã lưu' : 'Lưu';
                }
            });
        });
    });

    // 7. Copy link button (PC & Mobile)
    document.querySelectorAll('.btn_copy').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            if (navigator.clipboard) {
                navigator.clipboard.writeText(window.location.href).catch(function () {});
            }
            var tip = btn.querySelector('.tip');
            if (tip) {
                tip.style.display = 'block';
                setTimeout(function () {
                    tip.style.display = 'none';
                }, 1800);
            }
        });
    });

    // 8. Print button
    document.querySelectorAll('.print_content').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            window.print();
        });
    });

    // 9. Comment like toggle, tab switch, and local comment submission (PC & Mobile)
    function bindLikeButton(btn) {
        btn.addEventListener('click', function () {
            var baseLikes = parseInt(btn.getAttribute('data-likes') || '0', 10);
            var liked = btn.classList.toggle('liked');
            var total = liked ? baseLikes + 1 : baseLikes;
            btn.textContent = total > 0 ? 'Thích (' + total + ')' : 'Thích';
        });
    }

    document.querySelectorAll('.vne-comment-like-btn').forEach(bindLikeButton);

    document.querySelectorAll('.vne-comment-tabs').forEach(function (tabGroup) {
        var tabs = tabGroup.querySelectorAll('button');
        tabs.forEach(function (tab) {
            tab.addEventListener('click', function () {
                tabs.forEach(function (t) { t.classList.remove('active'); });
                tab.classList.add('active');
            });
        });
    });

    document.querySelectorAll('.vne-comment-form').forEach(function (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var box = form.closest('.vne-comment-box');
            var input = form.querySelector('textarea');
            var list = box ? box.querySelector('.vne-comment-list') : null;
            if (!input || !list) return;
            var text = input.value.trim();
            if (!text) return;

            var item = document.createElement('div');
            item.className = 'vne-comment-item';
            item.innerHTML =
                '<div class="vne-comment-avatar">B</div>' +
                '<div class="vne-comment-body">' +
                    '<div class="vne-comment-text"><strong>Bạn đọc</strong></div>' +
                    '<div class="vne-comment-meta">' +
                        '<button type="button" class="vne-comment-like-btn" data-likes="0">Thích</button>' +
                        '<button type="button" class="vne-comment-reply-btn">Trả lời</button>' +
                        '<span>Vừa xong</span>' +
                    '</div>' +
                '</div>';
            item.querySelector('.vne-comment-text').appendChild(document.createTextNode(text));
            bindLikeButton(item.querySelector('.vne-comment-like-btn'));
            list.insertBefore(item, list.firstChild);
            input.value = '';

            var count = list.querySelectorAll('.vne-comment-item').length;
            var totalEl = box.querySelector('.vne-comment-total, #vne-comment-total');
            if (totalEl) {
                totalEl.textContent = '(' + count + ')';
            }
            document.querySelectorAll('.num_cmt_detail').forEach(function (el) {
                el.textContent = String(count);
            });
        });
    });
});
