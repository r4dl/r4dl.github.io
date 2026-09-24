// Paper teasers: a muted looping video fades in over the still image.
// Desktop: plays while the row is hovered or has keyboard focus.
// Touch: plays while the row is mostly in view.
// Nothing plays when the visitor prefers reduced motion; the still stays.
(function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var canHover = window.matchMedia('(hover: hover)').matches;

    function play(video) {
        var p = video.play();
        if (p && p.catch) p.catch(function () { });
    }

    function stop(video) {
        video.pause();
        video.classList.remove('playing');
        video.currentTime = 0;
    }

    document.querySelectorAll('.teaser').forEach(function (teaser) {
        var video = teaser.querySelector('video');
        if (!video) return;
        var row = teaser.closest('tr') || teaser;

        video.addEventListener('playing', function () { video.classList.add('playing'); });

        if (canHover) {
            row.addEventListener('mouseenter', function () { play(video); });
            row.addEventListener('mouseleave', function () { stop(video); });
            row.addEventListener('focusin', function () { play(video); });
            row.addEventListener('focusout', function (e) {
                if (!row.contains(e.relatedTarget)) stop(video);
            });
        } else if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (entries) {
                entries.forEach(function (e) {
                    if (e.isIntersecting) play(video); else stop(video);
                });
            }, { threshold: 0.6 }).observe(row);
        }
    });
})();
