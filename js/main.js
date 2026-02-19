"use strict";
var LTApp = function () {
    this.INITED = !1
};

function AppBanner() {
    return void 0 !== AppBanner.instance || (AppBanner.instance = this, LTApp.call(this)), AppBanner.instance
}

function iDsToVars() {
    for (var n = document.getElementsByTagName("id"), e = 0; e < n.length; e++) {
        var t = n[e];
        t.id && (window[t.id] = document.getElementById(t.id))
    }
}
LTApp.prototype = {
    preload: function (n, e) {
        this.sources = n;
        var t, i = 0;
        if ($("*").each((function (n, e) {
                "SCRIPT" !== e.tagName && "feMergeNode" !== e.tagName && this.findImageInElement(e)
            }).bind(this)), 0 === this.sources.length) e.call();
        else if (document.images)
            for (var r = 0; r < this.sources.length; r++)(t = new Image).onload = (function () {
                ++i === this.sources.length && e.call()
            }).bind(this), t.src = this.sources[r];
        else e.call()
    },
    determineUrl: function (n) {
        var e, t = "",
            i = n.currentStyle || window.getComputedStyle(n, null);
        return "" !== i.backgroundImage && "none" !== i.backgroundImage || "" !== n.style.backgroundImage && "none" !== n.style.backgroundImage ? -1 === (e = i.backgroundImage || n.style.backgroundImage).indexOf("gradient(") && (t = e.split(",")) : void 0 !== n.getAttribute("src") && "img" === n.nodeName.toLowerCase() && (t = n.getAttribute("src")), [].concat(t)
    },
    findImageInElement: function (n) {
        var e = this.determineUrl(n),
            t = navigator.userAgent.match(/msie/i) || navigator.userAgent.match(/Opera/i) ? "?rand=" + Math.random() : "";
        e.forEach((function (n) {
            "" !== (n = this.stripUrl(n)) && this.sources.push(n + t)
        }).bind(this))
    },
    stripUrl: function (n) {
        return n = (n = (n = (n = (n = $.trim(n)).replace(/url\("/g, "")).replace(/url\(/g, "")).replace(/"\)/g, "")).replace(/\)/g, "")
    }
}, AppBanner.prototype = new LTApp, AppBanner.fn = AppBanner.prototype, AppBanner.getInstance = function () {
    return void 0 === AppBanner.instance && new AppBanner, AppBanner.instance
}, AppBanner.fn.init = function () {
    this.INITED || (this.INITED = !0, this.preload([], this.display.bind(this))), iDsToVars()
}, AppBanner.fn.display = function () {
    $("body").removeClass("loading"), $("body").addClass("loaded"), AppBanner.fn.anima()
}, AppBanner.fn.anima = function () {
    var n = new TimelineMax,
        e = ($(".animation-placeholder"), $(".isi")),
        t = $(".isi-main"),
        i = $(".isi_wrapper"),
        r = $(".contentWrapper"),
        a = null,
        o = 0,
        c = 0,
        s = 0,
        l = !1,
        p = !1,
        u = i.clientHeight;

    function d() {
        u = $(".isi_wrapper").outerHeight(), s = -1 * (e.outerHeight() - u), o = 9e4 - 9e4 * ((c = 100 * a.y / s) / 100), a.refresh(), setTimeout(function () {
            o = 60000
            100 <= c && (l = !0), a.scrollTo(0, s, o, {
                fn: function (n) {
                    return n
                }
            })
        }, 100)
    }

    function f() {
        a.isAnimating = !1
    }
    window.tl = n, a = new IScroll(".isi_wrapper", {
        scrollbars: "custom",
        interactiveScrollbars: !0,
        resizeScrollbars: !1,
        mouseWheel: !0,
        momentum: !0,
        click: !0,
        disablePointer: !0,
        disableTouch: !1,
        disableMouse: !1
    }), window.myScroll = a, $(".iScrollVerticalScrollbar").mouseenter(function () {
        a.scrollBy(0, 0, 1, {
            fn: function (n) {
                return n
            }
        })
    }), t.mouseenter(function () {
        f()
    }), t.mouseleave(function () {
        p && (l || d())
    }), a.on("scrollStart", function () {
        p && a.isAnimating && f()
    }), a.on("scrollEnd", function () {
        a.maxScrollY >= a.y && (f(), setTimeout(function () {
            a.scrollTo(0, 0, 2e3)
        }, 3e3))
    }), n.addLabel("frame1", "+=0").add(function () {
        p = !0, d()
    }, 14), r.on("click", AppBanner.fn.mainExitHandler), $(".medIsiExit").on("click", AppBanner.fn.medIsiExittHandler), $(".piIsiExit").on("click", AppBanner.fn.piExitHandler)
    }, AppBanner.fn.mainExitHandler = function (n) {
        n.preventDefault(), Enabler.exit("clickTag1", "https://www.orserduhcp.com/")
    }, AppBanner.fn.medIsiExittHandler = function (n) {
        n.preventDefault(), Enabler.exit("clickTag2", "https://www.fda.gov/safety/medwatch-fda-safety-information-and-adverse-event-reporting-program")
    }, AppBanner.fn.piExitHandler = function (n) {
        n.preventDefault(), Enabler.exit("clickTag3", "https://rxmenarinistemline.com/ORSERDU_elacestrant_Full_Prescribing_Information.pdf")
    }

document.querySelectorAll(".contentWrapper a").forEach(n => {
    n.addEventListener("click", function (n) {
        n.preventDefault()
    })
}); 