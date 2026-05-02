/*! For license information please see app.31ee3a7e.js.LICENSE.txt */
(self.webpackChunk = self.webpackChunk || []).push([
  [524],
  {
    2859: function (e, t, n) {
      "use strict";
      var i =
        (this && this.__importDefault) ||
        function (e) {
          return e && e.__esModule ? e : { default: e };
        };
      Object.defineProperty(t, "__esModule", { value: !0 });
      var r,
        a = i(n(14847));
      (r = document.querySelectorAll(".c-clientsSec_swiper")) &&
        r.forEach(function (e) {
          var t = e.querySelectorAll(".c-cardClient").length.toString();
          (null == e || e.setAttribute("data-clients", t),
            (0, a.default)({
              container: e,
              options: {
                grid: { rows: 2, fill: "row" },
                pagination: { type: "bullets" },
                breakpoints: { 992: { grid: { rows: 1 } } },
              },
            }));
        });
      var o;
      (o = document.querySelector(".c-clients2Sec_swiper")) &&
        (0, a.default)({
          container: o,
          options: {
            spaceBetween: 24,
            pagination: { type: "bullets" },
            navigation: {
              nextEl: ".c-clientsSec_swiperNext",
              prevEl: ".c-clientsSec_swiperPrev",
            },
            breakpoints: {
              991: { slidesPerView: 3, spaceBetween: 70 },
              1200: { slidesPerView: 3, spaceBetween: 120 },
            },
          },
        });
    },
    4183: function (e, t, n) {
      "use strict";
      var i =
        (this && this.__importDefault) ||
        function (e) {
          return e && e.__esModule ? e : { default: e };
        };
      Object.defineProperty(t, "__esModule", { value: !0 });
      var r = i(n(79244));
      n(51909);
      var a = n(14274),
        o = n(14274);
      !(function () {
        var e = document.querySelector(".l-main.-team");
        if (e) {
          var t = (0, o.isTabletRes)() ? 4 : 8,
            n = document.querySelector(".js-dropdown-area"),
            i =
              null == n ? void 0 : n.querySelector(".js-dropdown-area-control"),
            s =
              null == n
                ? void 0
                : n.querySelector(".js-dropdown-area-control-label"),
            l = null == n ? void 0 : n.querySelector(".js-dropdown-area-list"),
            c = null == l ? void 0 : l.querySelectorAll(".c-dropdown_listElem"),
            d = document.querySelector(".js-team-members");
          if (i && l && c && d) {
            var u = (0, r.default)(i, {
                appendTo: function () {
                  return e;
                },
                placement: "bottom-start",
                trigger: "click",
                interactive: !0,
                animation: "shift-away-subtle",
                duration: 100,
                allowHTML: !0,
                maxWidth: "none",
                content: l,
                onShow: function () {
                  i.classList.add("-focus");
                },
                onHide: function () {
                  i.classList.remove("-focus");
                },
              }),
              p = null,
              f = function (e, n) {
                return fetch(e)
                  .then(function (e) {
                    return e.json();
                  })
                  .then(function (e) {
                    e.teamMembers.forEach(function (e, i) {
                      var r = (n - 1) * t + (i + 1),
                        a = d.querySelector(
                          '.-member[data-col="'.concat(r, '"]'),
                        );
                      a &&
                        (a.classList.add("-hidden"),
                        (a.innerHTML = '\n                        <a href="'
                          .concat(
                            e.route.path,
                            '" class="c-cardMember -hidden">      \n                            <figure class="c-cardMember_photo -mb24 -mb16md">\n                                <picture>\n                                    <source media="(min-width: 992px)" srcset="',
                          )
                          .concat(e.photoFormats["x300.webp"], " 1x, ")
                          .concat(
                            e.photoFormats["x600.webp"],
                            ' 2x" type="image/webp">\n                                    <source media="(min-width: 992px)" srcset="',
                          )
                          .concat(e.photoFormats["x300.jpg"], " 1x, ")
                          .concat(
                            e.photoFormats["x600.jpg"],
                            ' 2x">\n                                    <source media="(min-width: 768px)" srcset="',
                          )
                          .concat(e.photoFormats["x220.webp"], ", ")
                          .concat(
                            e.photoFormats["x440.webp"],
                            ' 2x" type="image/webp">\n                                    <source media="(min-width: 768px)" srcset="',
                          )
                          .concat(e.photoFormats["x200.jpg"], " 1x, ")
                          .concat(
                            e.photoFormats["x440.jpg"],
                            ' 2x">\n                                    <source media="(min-width: 576px)" srcset="',
                          )
                          .concat(e.photoFormats["x350.webp"], " 1x, ")
                          .concat(
                            e.photoFormats["x440.webp"],
                            ' 2x" type="image/webp">\n                                    <source media="(min-width: 576px)" srcset="',
                          )
                          .concat(e.photoFormats["x350.jpg"], " 1x, ")
                          .concat(
                            e.photoFormats["x700.jpg"],
                            ' 2x">\n                                    <source media="(min-width: 376px)" srcset="',
                          )
                          .concat(e.photoFormats["x300.webp"], " 1x, ")
                          .concat(
                            e.photoFormats["x600.webp"],
                            ' 2x" type="image/webp">\n                                    <source media="(min-width: 376px)" srcset="',
                          )
                          .concat(e.photoFormats["x300.jpg"], " 1x, ")
                          .concat(
                            e.photoFormats["x600.jpg"],
                            ' 2x">\n                                    <source media="(min-width: 320px)" srcset="',
                          )
                          .concat(e.photoFormats["x200.webp"], " 1x, ")
                          .concat(
                            e.photoFormats["x400.jpg"],
                            ' 2x" type="image/webp">\n                                    <source media="(min-width: 320px)" srcset="',
                          )
                          .concat(e.photoFormats["x200.jpg"], " 1x, ")
                          .concat(
                            e.photoFormats["x400.jpg"],
                            ' 2x">\n                                    <source srcset="',
                          )
                          .concat(
                            e.photoFormats["x300.webp"],
                            '" type="image/webp">\n                                    <img title="',
                          )
                          .concat(e.name.firstName, " ")
                          .concat(e.name.lastName, '" alt="')
                          .concat(e.name.firstName, " ")
                          .concat(e.name.lastName, '" loading="lazy" src="')
                          .concat(
                            e.photoFormats["x300.jpg"],
                            '" width="257" height="342">\n                                </picture>\n                            </figure>\n                            <p class="t-text -f18_22 -f14md -cWhite -mb8 -mb0md">',
                          )
                          .concat(e.name.firstName, " ")
                          .concat(
                            e.name.lastName,
                            '</p>\n                            <h3 class="t-text -f18_22 -f12md -cWhite -op60">',
                          )
                          .concat(
                            e.position,
                            "</h3>\n                        </a>\n                        ",
                          )),
                        setTimeout(function () {
                          a.classList.remove("-hidden");
                        }, 100));
                    });
                  });
              },
              h = function (e) {
                var n = document.querySelectorAll(".js-team-textContent"),
                  i = document.querySelector(".js-members-counter"),
                  r =
                    "All" == e
                      ? "/api/team-members/?limit=".concat(t)
                      : "/api/team-members/?limit="
                          .concat(t, "&area=")
                          .concat(e);
                (p && (window.removeEventListener("scroll", p), (p = null)),
                  fetch(r)
                    .then(function (e) {
                      return e.json();
                    })
                    .then(function (o) {
                      var s;
                      i && (i.innerHTML = o.totalItems);
                      var l = Math.ceil(
                          parseInt((null == i ? void 0 : i.innerHTML) || "0") /
                            t,
                        ),
                        c = 1,
                        u = !1;
                      ((d.innerHTML = ""),
                        d.classList.remove("-animated"),
                        setTimeout(function () {
                          d.classList.add("-animated");
                        }, 100),
                        (function (e) {
                          for (var t = 1; t <= e; t++)
                            d.innerHTML +=
                              '\n                <div class="col-6 col-md-3 -mb60 -mb32md c-teamSec_col -member" data-col="'.concat(
                                t,
                                '">\n                    <div class="c-skeleton">\n                        <div class="c-skeleton_photo -mb24 -mb16md"></div>\n                        <div class="c-skeleton_content">\n                            <div class="c-skeleton_text -t1 -mb8 -mb2md"></div>   \n                            <div class="c-skeleton_text -t2"></div>   \n                        </div>\n                    </div>\n                </div>\n            ',
                              );
                        })(o.totalItems),
                        f(r, c),
                        (p = function () {
                          var e;
                          if (c <= l && !u) {
                            var n =
                                window.pageYOffset ||
                                document.documentElement.scrollTop,
                              i =
                                (null ===
                                  (e = d.querySelector(".c-cardMember")) ||
                                void 0 === e
                                  ? void 0
                                  : e.clientHeight) || 400;
                            n >
                              c * (t * (i / 4)) +
                                (0, a.getOffset)(d).top -
                                t * (i / 4) &&
                              c < l &&
                              ((u = !0),
                              f("".concat(r, "&page=").concat(c + 1), c + 1)
                                .then(function () {
                                  ((c += 1), (u = !1));
                                })
                                .catch(function () {
                                  u = !1;
                                }));
                          }
                        }),
                        window.addEventListener("scroll", p),
                        n.forEach(function (e) {
                          e.classList.remove("-active", "-animated");
                        }),
                        null ===
                          (s = document.querySelector(
                            ".js-team-textContent[data-area=".concat(e, "]"),
                          )) ||
                          void 0 === s ||
                          s.classList.add("-active"));
                    }));
              };
            (c.forEach(function (e) {
              e.addEventListener("click", function () {
                var t = e.dataset.option || null;
                t &&
                  (e.classList.contains("-selected") ||
                    (c.forEach(function (e) {
                      e.classList.remove("-selected");
                    }),
                    e.classList.add("-selected"),
                    s && (s.innerHTML = e.innerHTML),
                    setTimeout(function () {
                      u.hide();
                    }, 100),
                    h(t)));
              });
            }),
              h("All"));
            var m = document.createEvent("Event");
            (m.initEvent("scroll", !1, !0), window.dispatchEvent(m));
          }
        }
      })();
    },
    5939: (e, t, n) => {
      "use strict";
      (n(70751),
        n(81858),
        n(77678),
        n(29550),
        n(51646),
        n(61528),
        n(12544),
        n(80617),
        n(2859),
        n(21861),
        n(28930),
        n(69376),
        n(40690),
        n(6203),
        n(93055),
        n(50932),
        n(27016),
        n(28118),
        n(11279),
        n(31089),
        n(75521),
        n(26580),
        n(93184),
        n(32936),
        n(74302),
        n(84765),
        n(22210),
        n(23574),
        n(53653),
        n(89317),
        n(18923),
        n(4183),
        n(68443),
        n(60016),
        n(26290),
        n(17533),
        n(40285),
        n(33495),
        n(79492),
        n(63013),
        n(85585),
        n(57315),
        n(40549));
    },
    6203: function (e, t) {
      "use strict";
      var n =
          (this && this.__awaiter) ||
          function (e, t, n, i) {
            return new (n || (n = Promise))(function (r, a) {
              function o(e) {
                try {
                  l(i.next(e));
                } catch (e) {
                  a(e);
                }
              }
              function s(e) {
                try {
                  l(i.throw(e));
                } catch (e) {
                  a(e);
                }
              }
              function l(e) {
                var t;
                e.done
                  ? r(e.value)
                  : ((t = e.value),
                    t instanceof n
                      ? t
                      : new n(function (e) {
                          e(t);
                        })).then(o, s);
              }
              l((i = i.apply(e, t || [])).next());
            });
          },
        i =
          (this && this.__generator) ||
          function (e, t) {
            var n,
              i,
              r,
              a = {
                label: 0,
                sent: function () {
                  if (1 & r[0]) throw r[1];
                  return r[1];
                },
                trys: [],
                ops: [],
              },
              o = Object.create(
                ("function" == typeof Iterator ? Iterator : Object).prototype,
              );
            return (
              (o.next = s(0)),
              (o.throw = s(1)),
              (o.return = s(2)),
              "function" == typeof Symbol &&
                (o[Symbol.iterator] = function () {
                  return this;
                }),
              o
            );
            function s(s) {
              return function (l) {
                return (function (s) {
                  if (n) throw new TypeError("Generator is already executing.");
                  for (; o && ((o = 0), s[0] && (a = 0)), a; )
                    try {
                      if (
                        ((n = 1),
                        i &&
                          (r =
                            2 & s[0]
                              ? i.return
                              : s[0]
                                ? i.throw || ((r = i.return) && r.call(i), 0)
                                : i.next) &&
                          !(r = r.call(i, s[1])).done)
                      )
                        return r;
                      switch (((i = 0), r && (s = [2 & s[0], r.value]), s[0])) {
                        case 0:
                        case 1:
                          r = s;
                          break;
                        case 4:
                          return (a.label++, { value: s[1], done: !1 });
                        case 5:
                          (a.label++, (i = s[1]), (s = [0]));
                          continue;
                        case 7:
                          ((s = a.ops.pop()), a.trys.pop());
                          continue;
                        default:
                          if (
                            !((r = a.trys),
                            (r = r.length > 0 && r[r.length - 1]) ||
                              (6 !== s[0] && 2 !== s[0]))
                          ) {
                            a = 0;
                            continue;
                          }
                          if (
                            3 === s[0] &&
                            (!r || (s[1] > r[0] && s[1] < r[3]))
                          ) {
                            a.label = s[1];
                            break;
                          }
                          if (6 === s[0] && a.label < r[1]) {
                            ((a.label = r[1]), (r = s));
                            break;
                          }
                          if (r && a.label < r[2]) {
                            ((a.label = r[2]), a.ops.push(s));
                            break;
                          }
                          (r[2] && a.ops.pop(), a.trys.pop());
                          continue;
                      }
                      s = t.call(e, a);
                    } catch (e) {
                      ((s = [6, e]), (i = 0));
                    } finally {
                      n = r = 0;
                    }
                  if (5 & s[0]) throw s[1];
                  return { value: s[0] ? s[1] : void 0, done: !0 };
                })([s, l]);
              };
            }
          };
      Object.defineProperty(t, "__esModule", { value: !0 });
      var r;
      null == (r = document.querySelectorAll('button[type="submit"]')) ||
        r.forEach(function (e) {
          var t = e.closest("form");
          t &&
            (null == e ||
              e.addEventListener("click", function (e) {
                return n(void 0, void 0, void 0, function () {
                  var n, r;
                  return i(this, function (i) {
                    switch (i.label) {
                      case 0:
                        (e.preventDefault(),
                          (n = new FormData(t)),
                          (i.label = 1));
                      case 1:
                        return (
                          i.trys.push([1, 4, , 5]),
                          [
                            4,
                            fetch(t.getAttribute("action") || "", {
                              method: "POST",
                              body: n,
                            }),
                          ]
                        );
                      case 2:
                        return [4, i.sent().json()];
                      case 3:
                        return (
                          (r = i.sent()).errors
                            ? Object.entries(r.errors.fields).forEach(
                                function (e) {
                                  var n = e[0],
                                    i = e[1],
                                    r = t.querySelector(
                                      '[id="'.concat(n, '"]'),
                                    ),
                                    a = null == r ? void 0 : r.parentElement;
                                  a &&
                                    !(null == a
                                      ? void 0
                                      : a.classList.contains("f-group")) &&
                                    (a = a.parentElement);
                                  var o =
                                    null == a
                                      ? void 0
                                      : a.querySelector(".f-error");
                                  r &&
                                    o &&
                                    ((o.textContent = i),
                                    null == a || a.classList.add("-error"));
                                },
                              )
                            : ((window.dataLayer = window.dataLayer || []),
                              window.dataLayer.push({ event: "contact_sent" }),
                              (function () {
                                var e = document.querySelector(
                                  ".c-modal2.-contactForms",
                                );
                                if (e) {
                                  var t = document.documentElement;
                                  (t.classList.contains("-modal2Open")
                                    ? t.classList.add("-twoModals")
                                    : t.classList.add("-modal2Open"),
                                    e.classList.add("-opened"),
                                    e.classList.add("-thanks"));
                                }
                              })()),
                          [3, 5]
                        );
                      case 4:
                        return (i.sent(), [3, 5]);
                      case 5:
                        return [2];
                    }
                  });
                });
              }));
        });
      !(function () {
        var e = document.querySelectorAll("input, textarea, select"),
          t = function (e) {
            var t = null == e ? void 0 : e.parentElement;
            (t &&
              !(null == t ? void 0 : t.classList.contains("f-group")) &&
              (t = t.parentElement),
              null == t || t.classList.remove("-error"));
            var n = null == t ? void 0 : t.querySelector(".f-error");
            n && (n.textContent = "");
          };
        e.forEach(function (e) {
          (e.addEventListener("input", function () {
            return t(e);
          }),
            e.addEventListener("change", function () {
              return t(e);
            }));
        });
      })();
      !(function () {
        var e = document.querySelector(".c-formSec");
        if (e) {
          var t = new URLSearchParams(window.location.search),
            n = window.location.pathname,
            i = e.querySelector(".js-thanksClose"),
            r = document.documentElement;
          (t.get("saudiForm") &&
            (null == e || e.classList.add("-thanks"),
            window.history.replaceState("", "", n),
            (r.style.scrollBehavior = "unset"),
            setTimeout(function () {
              r.style.scrollBehavior = "smooth";
            }, 500),
            e.scrollIntoView()),
            null == i ||
              i.addEventListener("click", function () {
                null == e || e.classList.remove("-thanks");
              }));
        }
      })();
      !(function () {
        var e = new URLSearchParams(window.location.search).get("emailError"),
          t = window.location.pathname,
          n = document.documentElement;
        if ("corporate" === e) {
          var i =
            "rtl" == n.getAttribute("dir")
              ? "يرجى استخدام البريد الإلكتروني للشركة."
              : "Please use your company email address.";
          (document
            .querySelectorAll('input[type="email"][data-validate-corporate]')
            .forEach(function (e) {
              var t = e.closest(".f-group"),
                n = null == t ? void 0 : t.querySelector(".f-error");
              t && n && ((n.textContent = i), t.classList.add("-error"));
            }),
            window.history.replaceState("", "", t));
        }
      })();
    },
    10436: (e) => {
      var t;
      ((t = function (e) {
        "use strict";
        return (function () {
          for (
            var t = [
                ["Afghanistan (‫افغانستان‬‎)", "af", "93"],
                ["Albania (Shqipëri)", "al", "355"],
                ["Algeria (‫الجزائر‬‎)", "dz", "213"],
                ["American Samoa", "as", "1", 5, ["684"]],
                ["Andorra", "ad", "376"],
                ["Angola", "ao", "244"],
                ["Anguilla", "ai", "1", 6, ["264"]],
                ["Antigua and Barbuda", "ag", "1", 7, ["268"]],
                ["Argentina", "ar", "54"],
                ["Armenia (Հայաստան)", "am", "374"],
                ["Aruba", "aw", "297"],
                ["Ascension Island", "ac", "247"],
                ["Australia", "au", "61", 0],
                ["Austria (Österreich)", "at", "43"],
                ["Azerbaijan (Azərbaycan)", "az", "994"],
                ["Bahamas", "bs", "1", 8, ["242"]],
                ["Bahrain (‫البحرين‬‎)", "bh", "973"],
                ["Bangladesh (বাংলাদেশ)", "bd", "880"],
                ["Barbados", "bb", "1", 9, ["246"]],
                ["Belarus (Беларусь)", "by", "375"],
                ["Belgium (België)", "be", "32"],
                ["Belize", "bz", "501"],
                ["Benin (Bénin)", "bj", "229"],
                ["Bermuda", "bm", "1", 10, ["441"]],
                ["Bhutan (འབྲུག)", "bt", "975"],
                ["Bolivia", "bo", "591"],
                ["Bosnia and Herzegovina (Босна и Херцеговина)", "ba", "387"],
                ["Botswana", "bw", "267"],
                ["Brazil (Brasil)", "br", "55"],
                ["British Indian Ocean Territory", "io", "246"],
                ["British Virgin Islands", "vg", "1", 11, ["284"]],
                ["Brunei", "bn", "673"],
                ["Bulgaria (България)", "bg", "359"],
                ["Burkina Faso", "bf", "226"],
                ["Burundi (Uburundi)", "bi", "257"],
                ["Cambodia (កម្ពុជា)", "kh", "855"],
                ["Cameroon (Cameroun)", "cm", "237"],
                [
                  "Canada",
                  "ca",
                  "1",
                  1,
                  [
                    "204",
                    "226",
                    "236",
                    "249",
                    "250",
                    "289",
                    "306",
                    "343",
                    "365",
                    "387",
                    "403",
                    "416",
                    "418",
                    "431",
                    "437",
                    "438",
                    "450",
                    "506",
                    "514",
                    "519",
                    "548",
                    "579",
                    "581",
                    "587",
                    "604",
                    "613",
                    "639",
                    "647",
                    "672",
                    "705",
                    "709",
                    "742",
                    "778",
                    "780",
                    "782",
                    "807",
                    "819",
                    "825",
                    "867",
                    "873",
                    "902",
                    "905",
                  ],
                ],
                ["Cape Verde (Kabu Verdi)", "cv", "238"],
                ["Caribbean Netherlands", "bq", "599", 1, ["3", "4", "7"]],
                ["Cayman Islands", "ky", "1", 12, ["345"]],
                [
                  "Central African Republic (République centrafricaine)",
                  "cf",
                  "236",
                ],
                ["Chad (Tchad)", "td", "235"],
                ["Chile", "cl", "56"],
                ["China (中国)", "cn", "86"],
                ["Christmas Island", "cx", "61", 2, ["89164"]],
                ["Cocos (Keeling) Islands", "cc", "61", 1, ["89162"]],
                ["Colombia", "co", "57"],
                ["Comoros (‫جزر القمر‬‎)", "km", "269"],
                ["Congo (DRC) (Jamhuri ya Kidemokrasia ya Kongo)", "cd", "243"],
                ["Congo (Republic) (Congo-Brazzaville)", "cg", "242"],
                ["Cook Islands", "ck", "682"],
                ["Costa Rica", "cr", "506"],
                ["Côte d’Ivoire", "ci", "225"],
                ["Croatia (Hrvatska)", "hr", "385"],
                ["Cuba", "cu", "53"],
                ["Curaçao", "cw", "599", 0],
                ["Cyprus (Κύπρος)", "cy", "357"],
                ["Czech Republic (Česká republika)", "cz", "420"],
                ["Denmark (Danmark)", "dk", "45"],
                ["Djibouti", "dj", "253"],
                ["Dominica", "dm", "1", 13, ["767"]],
                [
                  "Dominican Republic (República Dominicana)",
                  "do",
                  "1",
                  2,
                  ["809", "829", "849"],
                ],
                ["Ecuador", "ec", "593"],
                ["Egypt (‫مصر‬‎)", "eg", "20"],
                ["El Salvador", "sv", "503"],
                ["Equatorial Guinea (Guinea Ecuatorial)", "gq", "240"],
                ["Eritrea", "er", "291"],
                ["Estonia (Eesti)", "ee", "372"],
                ["Eswatini", "sz", "268"],
                ["Ethiopia", "et", "251"],
                ["Falkland Islands (Islas Malvinas)", "fk", "500"],
                ["Faroe Islands (Føroyar)", "fo", "298"],
                ["Fiji", "fj", "679"],
                ["Finland (Suomi)", "fi", "358", 0],
                ["France", "fr", "33"],
                ["French Guiana (Guyane française)", "gf", "594"],
                ["French Polynesia (Polynésie française)", "pf", "689"],
                ["Gabon", "ga", "241"],
                ["Gambia", "gm", "220"],
                ["Georgia (საქართველო)", "ge", "995"],
                ["Germany (Deutschland)", "de", "49"],
                ["Ghana (Gaana)", "gh", "233"],
                ["Gibraltar", "gi", "350"],
                ["Greece (Ελλάδα)", "gr", "30"],
                ["Greenland (Kalaallit Nunaat)", "gl", "299"],
                ["Grenada", "gd", "1", 14, ["473"]],
                ["Guadeloupe", "gp", "590", 0],
                ["Guam", "gu", "1", 15, ["671"]],
                ["Guatemala", "gt", "502"],
                ["Guernsey", "gg", "44", 1, ["1481", "7781", "7839", "7911"]],
                ["Guinea (Guinée)", "gn", "224"],
                ["Guinea-Bissau (Guiné Bissau)", "gw", "245"],
                ["Guyana", "gy", "592"],
                ["Haiti", "ht", "509"],
                ["Honduras", "hn", "504"],
                ["Hong Kong (香港)", "hk", "852"],
                ["Hungary (Magyarország)", "hu", "36"],
                ["Iceland (Ísland)", "is", "354"],
                ["India (भारत)", "in", "91"],
                ["Indonesia", "id", "62"],
                ["Iran (‫ایران‬‎)", "ir", "98"],
                ["Iraq (‫العراق‬‎)", "iq", "964"],
                ["Ireland", "ie", "353"],
                [
                  "Isle of Man",
                  "im",
                  "44",
                  2,
                  ["1624", "74576", "7524", "7924", "7624"],
                ],
                ["Israel (‫ישראל‬‎)", "il", "972"],
                ["Italy (Italia)", "it", "39", 0],
                ["Jamaica", "jm", "1", 4, ["876", "658"]],
                ["Japan (日本)", "jp", "81"],
                [
                  "Jersey",
                  "je",
                  "44",
                  3,
                  ["1534", "7509", "7700", "7797", "7829", "7937"],
                ],
                ["Jordan (‫الأردن‬‎)", "jo", "962"],
                ["Kazakhstan (Казахстан)", "kz", "7", 1, ["33", "7"]],
                ["Kenya", "ke", "254"],
                ["Kiribati", "ki", "686"],
                ["Kosovo", "xk", "383"],
                ["Kuwait (‫الكويت‬‎)", "kw", "965"],
                ["Kyrgyzstan (Кыргызстан)", "kg", "996"],
                ["Laos (ລາວ)", "la", "856"],
                ["Latvia (Latvija)", "lv", "371"],
                ["Lebanon (‫لبنان‬‎)", "lb", "961"],
                ["Lesotho", "ls", "266"],
                ["Liberia", "lr", "231"],
                ["Libya (‫ليبيا‬‎)", "ly", "218"],
                ["Liechtenstein", "li", "423"],
                ["Lithuania (Lietuva)", "lt", "370"],
                ["Luxembourg", "lu", "352"],
                ["Macau (澳門)", "mo", "853"],
                ["North Macedonia (Македонија)", "mk", "389"],
                ["Madagascar (Madagasikara)", "mg", "261"],
                ["Malawi", "mw", "265"],
                ["Malaysia", "my", "60"],
                ["Maldives", "mv", "960"],
                ["Mali", "ml", "223"],
                ["Malta", "mt", "356"],
                ["Marshall Islands", "mh", "692"],
                ["Martinique", "mq", "596"],
                ["Mauritania (‫موريتانيا‬‎)", "mr", "222"],
                ["Mauritius (Moris)", "mu", "230"],
                ["Mayotte", "yt", "262", 1, ["269", "639"]],
                ["Mexico (México)", "mx", "52"],
                ["Micronesia", "fm", "691"],
                ["Moldova (Republica Moldova)", "md", "373"],
                ["Monaco", "mc", "377"],
                ["Mongolia (Монгол)", "mn", "976"],
                ["Montenegro (Crna Gora)", "me", "382"],
                ["Montserrat", "ms", "1", 16, ["664"]],
                ["Morocco (‫المغرب‬‎)", "ma", "212", 0],
                ["Mozambique (Moçambique)", "mz", "258"],
                ["Myanmar (Burma) (မြန်မာ)", "mm", "95"],
                ["Namibia (Namibië)", "na", "264"],
                ["Nauru", "nr", "674"],
                ["Nepal (नेपाल)", "np", "977"],
                ["Netherlands (Nederland)", "nl", "31"],
                ["New Caledonia (Nouvelle-Calédonie)", "nc", "687"],
                ["New Zealand", "nz", "64"],
                ["Nicaragua", "ni", "505"],
                ["Niger (Nijar)", "ne", "227"],
                ["Nigeria", "ng", "234"],
                ["Niue", "nu", "683"],
                ["Norfolk Island", "nf", "672"],
                ["North Korea (조선 민주주의 인민 공화국)", "kp", "850"],
                ["Northern Mariana Islands", "mp", "1", 17, ["670"]],
                ["Norway (Norge)", "no", "47", 0],
                ["Oman (‫عُمان‬‎)", "om", "968"],
                ["Pakistan (‫پاکستان‬‎)", "pk", "92"],
                ["Palau", "pw", "680"],
                ["Palestine (‫فلسطين‬‎)", "ps", "970"],
                ["Panama (Panamá)", "pa", "507"],
                ["Papua New Guinea", "pg", "675"],
                ["Paraguay", "py", "595"],
                ["Peru (Perú)", "pe", "51"],
                ["Philippines", "ph", "63"],
                ["Poland (Polska)", "pl", "48"],
                ["Portugal", "pt", "351"],
                ["Puerto Rico", "pr", "1", 3, ["787", "939"]],
                ["Qatar (‫قطر‬‎)", "qa", "974"],
                ["Réunion (La Réunion)", "re", "262", 0],
                ["Romania (România)", "ro", "40"],
                ["Russia (Россия)", "ru", "7", 0],
                ["Rwanda", "rw", "250"],
                ["Saint Barthélemy", "bl", "590", 1],
                ["Saint Helena", "sh", "290"],
                ["Saint Kitts and Nevis", "kn", "1", 18, ["869"]],
                ["Saint Lucia", "lc", "1", 19, ["758"]],
                [
                  "Saint Martin (Saint-Martin (partie française))",
                  "mf",
                  "590",
                  2,
                ],
                [
                  "Saint Pierre and Miquelon (Saint-Pierre-et-Miquelon)",
                  "pm",
                  "508",
                ],
                ["Saint Vincent and the Grenadines", "vc", "1", 20, ["784"]],
                ["Samoa", "ws", "685"],
                ["San Marino", "sm", "378"],
                ["São Tomé and Príncipe (São Tomé e Príncipe)", "st", "239"],
                ["Saudi Arabia (‫المملكة العربية السعودية‬‎)", "sa", "966"],
                ["Senegal (Sénégal)", "sn", "221"],
                ["Serbia (Србија)", "rs", "381"],
                ["Seychelles", "sc", "248"],
                ["Sierra Leone", "sl", "232"],
                ["Singapore", "sg", "65"],
                ["Sint Maarten", "sx", "1", 21, ["721"]],
                ["Slovakia (Slovensko)", "sk", "421"],
                ["Slovenia (Slovenija)", "si", "386"],
                ["Solomon Islands", "sb", "677"],
                ["Somalia (Soomaaliya)", "so", "252"],
                ["South Africa", "za", "27"],
                ["South Korea (대한민국)", "kr", "82"],
                ["South Sudan (‫جنوب السودان‬‎)", "ss", "211"],
                ["Spain (España)", "es", "34"],
                ["Sri Lanka (ශ්‍රී ලංකාව)", "lk", "94"],
                ["Sudan (‫السودان‬‎)", "sd", "249"],
                ["Suriname", "sr", "597"],
                ["Svalbard and Jan Mayen", "sj", "47", 1, ["79"]],
                ["Sweden (Sverige)", "se", "46"],
                ["Switzerland (Schweiz)", "ch", "41"],
                ["Syria (‫سوريا‬‎)", "sy", "963"],
                ["Taiwan (台灣)", "tw", "886"],
                ["Tajikistan", "tj", "992"],
                ["Tanzania", "tz", "255"],
                ["Thailand (ไทย)", "th", "66"],
                ["Timor-Leste", "tl", "670"],
                ["Togo", "tg", "228"],
                ["Tokelau", "tk", "690"],
                ["Tonga", "to", "676"],
                ["Trinidad and Tobago", "tt", "1", 22, ["868"]],
                ["Tunisia (‫تونس‬‎)", "tn", "216"],
                ["Turkey (Türkiye)", "tr", "90"],
                ["Turkmenistan", "tm", "993"],
                ["Turks and Caicos Islands", "tc", "1", 23, ["649"]],
                ["Tuvalu", "tv", "688"],
                ["U.S. Virgin Islands", "vi", "1", 24, ["340"]],
                ["Uganda", "ug", "256"],
                ["Ukraine (Україна)", "ua", "380"],
                [
                  "United Arab Emirates (‫الإمارات العربية المتحدة‬‎)",
                  "ae",
                  "971",
                ],
                ["United Kingdom", "gb", "44", 0],
                ["United States", "us", "1", 0],
                ["Uruguay", "uy", "598"],
                ["Uzbekistan (Oʻzbekiston)", "uz", "998"],
                ["Vanuatu", "vu", "678"],
                ["Vatican City (Città del Vaticano)", "va", "39", 1, ["06698"]],
                ["Venezuela", "ve", "58"],
                ["Vietnam (Việt Nam)", "vn", "84"],
                ["Wallis and Futuna (Wallis-et-Futuna)", "wf", "681"],
                [
                  "Western Sahara (‫الصحراء الغربية‬‎)",
                  "eh",
                  "212",
                  1,
                  ["5288", "5289"],
                ],
                ["Yemen (‫اليمن‬‎)", "ye", "967"],
                ["Zambia", "zm", "260"],
                ["Zimbabwe", "zw", "263"],
                ["Åland Islands", "ax", "358", 1, ["18"]],
              ],
              n = 0;
            n < t.length;
            n++
          ) {
            var i = t[n];
            t[n] = {
              name: i[0],
              iso2: i[1],
              dialCode: i[2],
              priority: i[3] || 0,
              areaCodes: i[4] || null,
            };
          }
          function r(e, t) {
            for (var n = 0; n < t.length; n++) {
              var i = t[n];
              ((i.enumerable = i.enumerable || !1),
                (i.configurable = !0),
                "value" in i && (i.writable = !0),
                Object.defineProperty(e, i.key, i));
            }
          }
          var a = {
            getInstance: function (e) {
              var t = e.getAttribute("data-intl-tel-input-id");
              return window.intlTelInputGlobals.instances[t];
            },
            instances: {},
            documentReady: function () {
              return "complete" === document.readyState;
            },
          };
          "object" == typeof window && (window.intlTelInputGlobals = a);
          var o = 0,
            s = {
              allowDropdown: !0,
              autoHideDialCode: !0,
              autoPlaceholder: "polite",
              customContainer: "",
              customPlaceholder: null,
              dropdownContainer: null,
              excludeCountries: [],
              formatOnDisplay: !0,
              geoIpLookup: null,
              hiddenInput: "",
              initialCountry: "",
              localizedCountries: null,
              nationalMode: !0,
              onlyCountries: [],
              placeholderNumberType: "MOBILE",
              preferredCountries: ["us", "gb"],
              separateDialCode: !1,
              utilsScript: "",
            },
            l = [
              "800",
              "822",
              "833",
              "844",
              "855",
              "866",
              "877",
              "880",
              "881",
              "882",
              "883",
              "884",
              "885",
              "886",
              "887",
              "888",
              "889",
            ],
            c = function (e, t) {
              for (var n = Object.keys(e), i = 0; i < n.length; i++)
                t(n[i], e[n[i]]);
            },
            d = function (e) {
              c(window.intlTelInputGlobals.instances, function (t) {
                window.intlTelInputGlobals.instances[t][e]();
              });
            },
            u = (function () {
              function n(e, t) {
                var i = this;
                (!(function (e, t) {
                  if (!(e instanceof t))
                    throw new TypeError("Cannot call a class as a function");
                })(this, n),
                  (this.id = o++),
                  (this.telInput = e),
                  (this.activeItem = null),
                  (this.highlightedItem = null));
                var r = t || {};
                ((this.options = {}),
                  c(s, function (e, t) {
                    i.options[e] = r.hasOwnProperty(e) ? r[e] : t;
                  }),
                  (this.hadInitialPlaceholder = Boolean(
                    e.getAttribute("placeholder"),
                  )));
              }
              var i, a, u;
              return (
                (i = n),
                (a = [
                  {
                    key: "_init",
                    value: function () {
                      var e = this;
                      if (
                        (this.options.nationalMode &&
                          (this.options.autoHideDialCode = !1),
                        this.options.separateDialCode &&
                          (this.options.autoHideDialCode =
                            this.options.nationalMode =
                              !1),
                        (this.isMobile =
                          /Android.+Mobile|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
                            navigator.userAgent,
                          )),
                        this.isMobile &&
                          (document.body.classList.add("iti-mobile"),
                          this.options.dropdownContainer ||
                            (this.options.dropdownContainer = document.body)),
                        "undefined" != typeof Promise)
                      ) {
                        var t = new Promise(function (t, n) {
                            ((e.resolveAutoCountryPromise = t),
                              (e.rejectAutoCountryPromise = n));
                          }),
                          n = new Promise(function (t, n) {
                            ((e.resolveUtilsScriptPromise = t),
                              (e.rejectUtilsScriptPromise = n));
                          });
                        this.promise = Promise.all([t, n]);
                      } else
                        ((this.resolveAutoCountryPromise =
                          this.rejectAutoCountryPromise =
                            function () {}),
                          (this.resolveUtilsScriptPromise =
                            this.rejectUtilsScriptPromise =
                              function () {}));
                      ((this.selectedCountryData = {}),
                        this._processCountryData(),
                        this._generateMarkup(),
                        this._setInitialState(),
                        this._initListeners(),
                        this._initRequests());
                    },
                  },
                  {
                    key: "_processCountryData",
                    value: function () {
                      (this._processAllCountries(),
                        this._processCountryCodes(),
                        this._processPreferredCountries(),
                        this.options.localizedCountries &&
                          this._translateCountriesByLocale(),
                        (this.options.onlyCountries.length ||
                          this.options.localizedCountries) &&
                          this.countries.sort(this._countryNameSort));
                    },
                  },
                  {
                    key: "_addCountryCode",
                    value: function (t, n, i) {
                      (n.length > this.countryCodeMaxLen &&
                        (this.countryCodeMaxLen = n.length),
                        this.countryCodes.hasOwnProperty(n) ||
                          (this.countryCodes[n] = []));
                      for (var r = 0; r < this.countryCodes[n].length; r++)
                        if (this.countryCodes[n][r] === t) return;
                      var a = i !== e ? i : this.countryCodes[n].length;
                      this.countryCodes[n][a] = t;
                    },
                  },
                  {
                    key: "_processAllCountries",
                    value: function () {
                      if (this.options.onlyCountries.length) {
                        var e = this.options.onlyCountries.map(function (e) {
                          return e.toLowerCase();
                        });
                        this.countries = t.filter(function (t) {
                          return e.indexOf(t.iso2) > -1;
                        });
                      } else if (this.options.excludeCountries.length) {
                        var n = this.options.excludeCountries.map(function (e) {
                          return e.toLowerCase();
                        });
                        this.countries = t.filter(function (e) {
                          return -1 === n.indexOf(e.iso2);
                        });
                      } else this.countries = t;
                    },
                  },
                  {
                    key: "_translateCountriesByLocale",
                    value: function () {
                      for (var e = 0; e < this.countries.length; e++) {
                        var t = this.countries[e].iso2.toLowerCase();
                        this.options.localizedCountries.hasOwnProperty(t) &&
                          (this.countries[e].name =
                            this.options.localizedCountries[t]);
                      }
                    },
                  },
                  {
                    key: "_countryNameSort",
                    value: function (e, t) {
                      return e.name.localeCompare(t.name);
                    },
                  },
                  {
                    key: "_processCountryCodes",
                    value: function () {
                      ((this.countryCodeMaxLen = 0),
                        (this.dialCodes = {}),
                        (this.countryCodes = {}));
                      for (var e = 0; e < this.countries.length; e++) {
                        var t = this.countries[e];
                        (this.dialCodes[t.dialCode] ||
                          (this.dialCodes[t.dialCode] = !0),
                          this._addCountryCode(t.iso2, t.dialCode, t.priority));
                      }
                      for (var n = 0; n < this.countries.length; n++) {
                        var i = this.countries[n];
                        if (i.areaCodes)
                          for (
                            var r = this.countryCodes[i.dialCode][0], a = 0;
                            a < i.areaCodes.length;
                            a++
                          ) {
                            for (
                              var o = i.areaCodes[a], s = 1;
                              s < o.length;
                              s++
                            ) {
                              var l = i.dialCode + o.substr(0, s);
                              (this._addCountryCode(r, l),
                                this._addCountryCode(i.iso2, l));
                            }
                            this._addCountryCode(i.iso2, i.dialCode + o);
                          }
                      }
                    },
                  },
                  {
                    key: "_processPreferredCountries",
                    value: function () {
                      this.preferredCountries = [];
                      for (
                        var e = 0;
                        e < this.options.preferredCountries.length;
                        e++
                      ) {
                        var t =
                            this.options.preferredCountries[e].toLowerCase(),
                          n = this._getCountryData(t, !1, !0);
                        n && this.preferredCountries.push(n);
                      }
                    },
                  },
                  {
                    key: "_createEl",
                    value: function (e, t, n) {
                      var i = document.createElement(e);
                      return (
                        t &&
                          c(t, function (e, t) {
                            return i.setAttribute(e, t);
                          }),
                        n && n.appendChild(i),
                        i
                      );
                    },
                  },
                  {
                    key: "_generateMarkup",
                    value: function () {
                      this.telInput.hasAttribute("autocomplete") ||
                        (this.telInput.form &&
                          this.telInput.form.hasAttribute("autocomplete")) ||
                        this.telInput.setAttribute("autocomplete", "off");
                      var e = "iti";
                      (this.options.allowDropdown &&
                        (e += " iti--allow-dropdown"),
                        this.options.separateDialCode &&
                          (e += " iti--separate-dial-code"),
                        this.options.customContainer &&
                          ((e += " "), (e += this.options.customContainer)));
                      var t = this._createEl("div", { class: e });
                      if (
                        (this.telInput.parentNode.insertBefore(
                          t,
                          this.telInput,
                        ),
                        (this.flagsContainer = this._createEl(
                          "div",
                          { class: "iti__flag-container" },
                          t,
                        )),
                        t.appendChild(this.telInput),
                        (this.selectedFlag = this._createEl(
                          "div",
                          {
                            class: "iti__selected-flag",
                            role: "combobox",
                            "aria-controls": "iti-".concat(
                              this.id,
                              "__country-listbox",
                            ),
                            "aria-owns": "iti-".concat(
                              this.id,
                              "__country-listbox",
                            ),
                            "aria-expanded": "false",
                          },
                          this.flagsContainer,
                        )),
                        (this.selectedFlagInner = this._createEl(
                          "div",
                          { class: "iti__flag" },
                          this.selectedFlag,
                        )),
                        this.options.separateDialCode &&
                          (this.selectedDialCode = this._createEl(
                            "div",
                            { class: "iti__selected-dial-code" },
                            this.selectedFlag,
                          )),
                        this.options.allowDropdown &&
                          (this.selectedFlag.setAttribute("tabindex", "0"),
                          (this.dropdownArrow = this._createEl(
                            "div",
                            { class: "iti__arrow" },
                            this.selectedFlag,
                          )),
                          (this.countryList = this._createEl("ul", {
                            class: "iti__country-list iti__hide",
                            id: "iti-".concat(this.id, "__country-listbox"),
                            role: "listbox",
                            "aria-label": "List of countries",
                          })),
                          this.preferredCountries.length &&
                            (this._appendListItems(
                              this.preferredCountries,
                              "iti__preferred",
                              !0,
                            ),
                            this._createEl(
                              "li",
                              {
                                class: "iti__divider",
                                role: "separator",
                                "aria-disabled": "true",
                              },
                              this.countryList,
                            )),
                          this._appendListItems(
                            this.countries,
                            "iti__standard",
                          ),
                          this.options.dropdownContainer
                            ? ((this.dropdown = this._createEl("div", {
                                class: "iti iti--container",
                              })),
                              this.dropdown.appendChild(this.countryList))
                            : this.flagsContainer.appendChild(
                                this.countryList,
                              )),
                        this.options.hiddenInput)
                      ) {
                        var n = this.options.hiddenInput,
                          i = this.telInput.getAttribute("name");
                        if (i) {
                          var r = i.lastIndexOf("[");
                          -1 !== r &&
                            (n = "".concat(i.substr(0, r), "[").concat(n, "]"));
                        }
                        ((this.hiddenInput = this._createEl("input", {
                          type: "hidden",
                          name: n,
                        })),
                          t.appendChild(this.hiddenInput));
                      }
                    },
                  },
                  {
                    key: "_appendListItems",
                    value: function (e, t, n) {
                      for (var i = "", r = 0; r < e.length; r++) {
                        var a = e[r],
                          o = n ? "-preferred" : "";
                        ((i += "<li class='iti__country "
                          .concat(t, "' tabIndex='-1' id='iti-")
                          .concat(this.id, "__item-")
                          .concat(a.iso2)
                          .concat(o, "' role='option' data-dial-code='")
                          .concat(a.dialCode, "' data-country-code='")
                          .concat(a.iso2, "' aria-selected='false'>")),
                          (i +=
                            "<div class='iti__flag-box'><div class='iti__flag iti__".concat(
                              a.iso2,
                              "'></div></div>",
                            )),
                          (i += "<span class='iti__country-name'>".concat(
                            a.name,
                            "</span>",
                          )),
                          (i += "<span class='iti__dial-code'>+".concat(
                            a.dialCode,
                            "</span>",
                          )),
                          (i += "</li>"));
                      }
                      this.countryList.insertAdjacentHTML("beforeend", i);
                    },
                  },
                  {
                    key: "_setInitialState",
                    value: function () {
                      var e = this.telInput.getAttribute("value"),
                        t = this.telInput.value,
                        n =
                          !e ||
                          "+" !== e.charAt(0) ||
                          (t && "+" === t.charAt(0))
                            ? t
                            : e,
                        i = this._getDialCode(n),
                        r = this._isRegionlessNanp(n),
                        a = this.options,
                        o = a.initialCountry,
                        s = a.nationalMode,
                        l = a.autoHideDialCode,
                        c = a.separateDialCode;
                      (i && !r
                        ? this._updateFlagFromNumber(n)
                        : "auto" !== o &&
                          (o
                            ? this._setFlag(o.toLowerCase())
                            : i && r
                              ? this._setFlag("us")
                              : ((this.defaultCountry = this.preferredCountries
                                  .length
                                  ? this.preferredCountries[0].iso2
                                  : this.countries[0].iso2),
                                n || this._setFlag(this.defaultCountry)),
                          n ||
                            s ||
                            l ||
                            c ||
                            (this.telInput.value = "+".concat(
                              this.selectedCountryData.dialCode,
                            ))),
                        n && this._updateValFromNumber(n));
                    },
                  },
                  {
                    key: "_initListeners",
                    value: function () {
                      (this._initKeyListeners(),
                        this.options.autoHideDialCode &&
                          this._initBlurListeners(),
                        this.options.allowDropdown &&
                          this._initDropdownListeners(),
                        this.hiddenInput && this._initHiddenInputListener());
                    },
                  },
                  {
                    key: "_initHiddenInputListener",
                    value: function () {
                      var e = this;
                      ((this._handleHiddenInputSubmit = function () {
                        e.hiddenInput.value = e.getNumber();
                      }),
                        this.telInput.form &&
                          this.telInput.form.addEventListener(
                            "submit",
                            this._handleHiddenInputSubmit,
                          ));
                    },
                  },
                  {
                    key: "_getClosestLabel",
                    value: function () {
                      for (var e = this.telInput; e && "LABEL" !== e.tagName; )
                        e = e.parentNode;
                      return e;
                    },
                  },
                  {
                    key: "_initDropdownListeners",
                    value: function () {
                      var e = this;
                      this._handleLabelClick = function (t) {
                        e.countryList.classList.contains("iti__hide")
                          ? e.telInput.focus()
                          : t.preventDefault();
                      };
                      var t = this._getClosestLabel();
                      (t && t.addEventListener("click", this._handleLabelClick),
                        (this._handleClickSelectedFlag = function () {
                          !e.countryList.classList.contains("iti__hide") ||
                            e.telInput.disabled ||
                            e.telInput.readOnly ||
                            e._showDropdown();
                        }),
                        this.selectedFlag.addEventListener(
                          "click",
                          this._handleClickSelectedFlag,
                        ),
                        (this._handleFlagsContainerKeydown = function (t) {
                          (e.countryList.classList.contains("iti__hide") &&
                            -1 !==
                              [
                                "ArrowUp",
                                "Up",
                                "ArrowDown",
                                "Down",
                                " ",
                                "Enter",
                              ].indexOf(t.key) &&
                            (t.preventDefault(),
                            t.stopPropagation(),
                            e._showDropdown()),
                            "Tab" === t.key && e._closeDropdown());
                        }),
                        this.flagsContainer.addEventListener(
                          "keydown",
                          this._handleFlagsContainerKeydown,
                        ));
                    },
                  },
                  {
                    key: "_initRequests",
                    value: function () {
                      var e = this;
                      (this.options.utilsScript && !window.intlTelInputUtils
                        ? window.intlTelInputGlobals.documentReady()
                          ? window.intlTelInputGlobals.loadUtils(
                              this.options.utilsScript,
                            )
                          : window.addEventListener("load", function () {
                              window.intlTelInputGlobals.loadUtils(
                                e.options.utilsScript,
                              );
                            })
                        : this.resolveUtilsScriptPromise(),
                        "auto" === this.options.initialCountry
                          ? this._loadAutoCountry()
                          : this.resolveAutoCountryPromise());
                    },
                  },
                  {
                    key: "_loadAutoCountry",
                    value: function () {
                      window.intlTelInputGlobals.autoCountry
                        ? this.handleAutoCountry()
                        : window.intlTelInputGlobals
                            .startedLoadingAutoCountry ||
                          ((window.intlTelInputGlobals.startedLoadingAutoCountry =
                            !0),
                          "function" == typeof this.options.geoIpLookup &&
                            this.options.geoIpLookup(
                              function (e) {
                                ((window.intlTelInputGlobals.autoCountry =
                                  e.toLowerCase()),
                                  setTimeout(function () {
                                    return d("handleAutoCountry");
                                  }));
                              },
                              function () {
                                return d("rejectAutoCountryPromise");
                              },
                            ));
                    },
                  },
                  {
                    key: "_initKeyListeners",
                    value: function () {
                      var e = this;
                      ((this._handleKeyupEvent = function () {
                        e._updateFlagFromNumber(e.telInput.value) &&
                          e._triggerCountryChange();
                      }),
                        this.telInput.addEventListener(
                          "keyup",
                          this._handleKeyupEvent,
                        ),
                        (this._handleClipboardEvent = function () {
                          setTimeout(e._handleKeyupEvent);
                        }),
                        this.telInput.addEventListener(
                          "cut",
                          this._handleClipboardEvent,
                        ),
                        this.telInput.addEventListener(
                          "paste",
                          this._handleClipboardEvent,
                        ));
                    },
                  },
                  {
                    key: "_cap",
                    value: function (e) {
                      var t = this.telInput.getAttribute("maxlength");
                      return t && e.length > t ? e.substr(0, t) : e;
                    },
                  },
                  {
                    key: "_initBlurListeners",
                    value: function () {
                      var e = this;
                      ((this._handleSubmitOrBlurEvent = function () {
                        e._removeEmptyDialCode();
                      }),
                        this.telInput.form &&
                          this.telInput.form.addEventListener(
                            "submit",
                            this._handleSubmitOrBlurEvent,
                          ),
                        this.telInput.addEventListener(
                          "blur",
                          this._handleSubmitOrBlurEvent,
                        ));
                    },
                  },
                  {
                    key: "_removeEmptyDialCode",
                    value: function () {
                      if ("+" === this.telInput.value.charAt(0)) {
                        var e = this._getNumeric(this.telInput.value);
                        (e && this.selectedCountryData.dialCode !== e) ||
                          (this.telInput.value = "");
                      }
                    },
                  },
                  {
                    key: "_getNumeric",
                    value: function (e) {
                      return e.replace(/\D/g, "");
                    },
                  },
                  {
                    key: "_trigger",
                    value: function (e) {
                      var t = document.createEvent("Event");
                      (t.initEvent(e, !0, !0), this.telInput.dispatchEvent(t));
                    },
                  },
                  {
                    key: "_showDropdown",
                    value: function () {
                      (this.countryList.classList.remove("iti__hide"),
                        this.selectedFlag.setAttribute("aria-expanded", "true"),
                        this._setDropdownPosition(),
                        this.activeItem &&
                          (this._highlightListItem(this.activeItem, !1),
                          this._scrollTo(this.activeItem, !0)),
                        this._bindDropdownListeners(),
                        this.dropdownArrow.classList.add("iti__arrow--up"),
                        this._trigger("open:countrydropdown"));
                    },
                  },
                  {
                    key: "_toggleClass",
                    value: function (e, t, n) {
                      n && !e.classList.contains(t)
                        ? e.classList.add(t)
                        : !n &&
                          e.classList.contains(t) &&
                          e.classList.remove(t);
                    },
                  },
                  {
                    key: "_setDropdownPosition",
                    value: function () {
                      var e = this;
                      if (
                        (this.options.dropdownContainer &&
                          this.options.dropdownContainer.appendChild(
                            this.dropdown,
                          ),
                        !this.isMobile)
                      ) {
                        var t = this.telInput.getBoundingClientRect(),
                          n =
                            window.pageYOffset ||
                            document.documentElement.scrollTop,
                          i = t.top + n,
                          r = this.countryList.offsetHeight,
                          a =
                            i + this.telInput.offsetHeight + r <
                            n + window.innerHeight,
                          o = i - r > n;
                        if (
                          (this._toggleClass(
                            this.countryList,
                            "iti__country-list--dropup",
                            !a && o,
                          ),
                          this.options.dropdownContainer)
                        ) {
                          var s = !a && o ? 0 : this.telInput.offsetHeight;
                          ((this.dropdown.style.top = "".concat(i + s, "px")),
                            (this.dropdown.style.left = "".concat(
                              t.left + document.body.scrollLeft,
                              "px",
                            )),
                            (this._handleWindowScroll = function () {
                              return e._closeDropdown();
                            }),
                            window.addEventListener(
                              "scroll",
                              this._handleWindowScroll,
                            ));
                        }
                      }
                    },
                  },
                  {
                    key: "_getClosestListItem",
                    value: function (e) {
                      for (
                        var t = e;
                        t &&
                        t !== this.countryList &&
                        !t.classList.contains("iti__country");
                      )
                        t = t.parentNode;
                      return t === this.countryList ? null : t;
                    },
                  },
                  {
                    key: "_bindDropdownListeners",
                    value: function () {
                      var e = this;
                      ((this._handleMouseoverCountryList = function (t) {
                        var n = e._getClosestListItem(t.target);
                        n && e._highlightListItem(n, !1);
                      }),
                        this.countryList.addEventListener(
                          "mouseover",
                          this._handleMouseoverCountryList,
                        ),
                        (this._handleClickCountryList = function (t) {
                          var n = e._getClosestListItem(t.target);
                          n && e._selectListItem(n);
                        }),
                        this.countryList.addEventListener(
                          "click",
                          this._handleClickCountryList,
                        ));
                      var t = !0;
                      ((this._handleClickOffToClose = function () {
                        (t || e._closeDropdown(), (t = !1));
                      }),
                        document.documentElement.addEventListener(
                          "click",
                          this._handleClickOffToClose,
                        ));
                      var n = "",
                        i = null;
                      ((this._handleKeydownOnDropdown = function (t) {
                        (t.preventDefault(),
                          "ArrowUp" === t.key ||
                          "Up" === t.key ||
                          "ArrowDown" === t.key ||
                          "Down" === t.key
                            ? e._handleUpDownKey(t.key)
                            : "Enter" === t.key
                              ? e._handleEnterKey()
                              : "Escape" === t.key
                                ? e._closeDropdown()
                                : /^[a-zA-ZÀ-ÿа-яА-Я ]$/.test(t.key) &&
                                  (i && clearTimeout(i),
                                  (n += t.key.toLowerCase()),
                                  e._searchForCountry(n),
                                  (i = setTimeout(function () {
                                    n = "";
                                  }, 1e3))));
                      }),
                        document.addEventListener(
                          "keydown",
                          this._handleKeydownOnDropdown,
                        ));
                    },
                  },
                  {
                    key: "_handleUpDownKey",
                    value: function (e) {
                      var t =
                        "ArrowUp" === e || "Up" === e
                          ? this.highlightedItem.previousElementSibling
                          : this.highlightedItem.nextElementSibling;
                      t &&
                        (t.classList.contains("iti__divider") &&
                          (t =
                            "ArrowUp" === e || "Up" === e
                              ? t.previousElementSibling
                              : t.nextElementSibling),
                        this._highlightListItem(t, !0));
                    },
                  },
                  {
                    key: "_handleEnterKey",
                    value: function () {
                      this.highlightedItem &&
                        this._selectListItem(this.highlightedItem);
                    },
                  },
                  {
                    key: "_searchForCountry",
                    value: function (e) {
                      for (var t = 0; t < this.countries.length; t++)
                        if (this._startsWith(this.countries[t].name, e)) {
                          var n = this.countryList.querySelector(
                            "#iti-"
                              .concat(this.id, "__item-")
                              .concat(this.countries[t].iso2),
                          );
                          (this._highlightListItem(n, !1),
                            this._scrollTo(n, !0));
                          break;
                        }
                    },
                  },
                  {
                    key: "_startsWith",
                    value: function (e, t) {
                      return e.substr(0, t.length).toLowerCase() === t;
                    },
                  },
                  {
                    key: "_updateValFromNumber",
                    value: function (e) {
                      var t = e;
                      if (
                        this.options.formatOnDisplay &&
                        window.intlTelInputUtils &&
                        this.selectedCountryData
                      ) {
                        var n =
                            !this.options.separateDialCode &&
                            (this.options.nationalMode || "+" !== t.charAt(0)),
                          i = intlTelInputUtils.numberFormat,
                          r = i.NATIONAL,
                          a = i.INTERNATIONAL,
                          o = n ? r : a;
                        t = intlTelInputUtils.formatNumber(
                          t,
                          this.selectedCountryData.iso2,
                          o,
                        );
                      }
                      ((t = this._beforeSetNumber(t)),
                        (this.telInput.value = t));
                    },
                  },
                  {
                    key: "_updateFlagFromNumber",
                    value: function (e) {
                      var t = e,
                        n = this.selectedCountryData.dialCode,
                        i = "1" === n;
                      (t &&
                        this.options.nationalMode &&
                        i &&
                        "+" !== t.charAt(0) &&
                        ("1" !== t.charAt(0) && (t = "1".concat(t)),
                        (t = "+".concat(t))),
                        this.options.separateDialCode &&
                          n &&
                          "+" !== t.charAt(0) &&
                          (t = "+".concat(n).concat(t)));
                      var r = this._getDialCode(t, !0),
                        a = this._getNumeric(t),
                        o = null;
                      if (r) {
                        var s = this.countryCodes[this._getNumeric(r)],
                          l =
                            -1 !== s.indexOf(this.selectedCountryData.iso2) &&
                            a.length <= r.length - 1;
                        if (!(("1" === n && this._isRegionlessNanp(a)) || l))
                          for (var c = 0; c < s.length; c++)
                            if (s[c]) {
                              o = s[c];
                              break;
                            }
                      } else
                        "+" === t.charAt(0) && a.length
                          ? (o = "")
                          : (t && "+" !== t) || (o = this.defaultCountry);
                      return null !== o && this._setFlag(o);
                    },
                  },
                  {
                    key: "_isRegionlessNanp",
                    value: function (e) {
                      var t = this._getNumeric(e);
                      if ("1" === t.charAt(0)) {
                        var n = t.substr(1, 3);
                        return -1 !== l.indexOf(n);
                      }
                      return !1;
                    },
                  },
                  {
                    key: "_highlightListItem",
                    value: function (e, t) {
                      var n = this.highlightedItem;
                      (n && n.classList.remove("iti__highlight"),
                        (this.highlightedItem = e),
                        this.highlightedItem.classList.add("iti__highlight"),
                        t && this.highlightedItem.focus());
                    },
                  },
                  {
                    key: "_getCountryData",
                    value: function (e, n, i) {
                      for (
                        var r = n ? t : this.countries, a = 0;
                        a < r.length;
                        a++
                      )
                        if (r[a].iso2 === e) return r[a];
                      if (i) return null;
                      throw new Error("No country data for '".concat(e, "'"));
                    },
                  },
                  {
                    key: "_setFlag",
                    value: function (e) {
                      var t = this.selectedCountryData.iso2
                        ? this.selectedCountryData
                        : {};
                      ((this.selectedCountryData = e
                        ? this._getCountryData(e, !1, !1)
                        : {}),
                        this.selectedCountryData.iso2 &&
                          (this.defaultCountry = this.selectedCountryData.iso2),
                        this.selectedFlagInner.setAttribute(
                          "class",
                          "iti__flag iti__".concat(e),
                        ));
                      var n = e
                        ? ""
                            .concat(this.selectedCountryData.name, ": +")
                            .concat(this.selectedCountryData.dialCode)
                        : "Unknown";
                      if (
                        (this.selectedFlag.setAttribute("title", n),
                        this.options.separateDialCode)
                      ) {
                        var i = this.selectedCountryData.dialCode
                          ? "+".concat(this.selectedCountryData.dialCode)
                          : "";
                        this.selectedDialCode.innerHTML = i;
                        var r =
                          this.selectedFlag.offsetWidth ||
                          this._getHiddenSelectedFlagWidth();
                        this.telInput.style.paddingLeft = "".concat(
                          r + 6,
                          "px",
                        );
                      }
                      if (
                        (this._updatePlaceholder(), this.options.allowDropdown)
                      ) {
                        var a = this.activeItem;
                        if (
                          (a &&
                            (a.classList.remove("iti__active"),
                            a.setAttribute("aria-selected", "false")),
                          e)
                        ) {
                          var o =
                            this.countryList.querySelector(
                              "#iti-"
                                .concat(this.id, "__item-")
                                .concat(e, "-preferred"),
                            ) ||
                            this.countryList.querySelector(
                              "#iti-".concat(this.id, "__item-").concat(e),
                            );
                          (o.setAttribute("aria-selected", "true"),
                            o.classList.add("iti__active"),
                            (this.activeItem = o),
                            this.selectedFlag.setAttribute(
                              "aria-activedescendant",
                              o.getAttribute("id"),
                            ));
                        }
                      }
                      return t.iso2 !== e;
                    },
                  },
                  {
                    key: "_getHiddenSelectedFlagWidth",
                    value: function () {
                      var e = this.telInput.parentNode.cloneNode();
                      ((e.style.visibility = "hidden"),
                        document.body.appendChild(e));
                      var t = this.flagsContainer.cloneNode();
                      e.appendChild(t);
                      var n = this.selectedFlag.cloneNode(!0);
                      t.appendChild(n);
                      var i = n.offsetWidth;
                      return (e.parentNode.removeChild(e), i);
                    },
                  },
                  {
                    key: "_updatePlaceholder",
                    value: function () {
                      var e =
                        "aggressive" === this.options.autoPlaceholder ||
                        (!this.hadInitialPlaceholder &&
                          "polite" === this.options.autoPlaceholder);
                      if (window.intlTelInputUtils && e) {
                        var t =
                            intlTelInputUtils.numberType[
                              this.options.placeholderNumberType
                            ],
                          n = this.selectedCountryData.iso2
                            ? intlTelInputUtils.getExampleNumber(
                                this.selectedCountryData.iso2,
                                this.options.nationalMode,
                                t,
                              )
                            : "";
                        ((n = this._beforeSetNumber(n)),
                          "function" == typeof this.options.customPlaceholder &&
                            (n = this.options.customPlaceholder(
                              n,
                              this.selectedCountryData,
                            )),
                          this.telInput.setAttribute("placeholder", n));
                      }
                    },
                  },
                  {
                    key: "_selectListItem",
                    value: function (e) {
                      var t = this._setFlag(
                        e.getAttribute("data-country-code"),
                      );
                      (this._closeDropdown(),
                        this._updateDialCode(
                          e.getAttribute("data-dial-code"),
                          !0,
                        ),
                        this.telInput.focus());
                      var n = this.telInput.value.length;
                      (this.telInput.setSelectionRange(n, n),
                        t && this._triggerCountryChange());
                    },
                  },
                  {
                    key: "_closeDropdown",
                    value: function () {
                      (this.countryList.classList.add("iti__hide"),
                        this.selectedFlag.setAttribute(
                          "aria-expanded",
                          "false",
                        ),
                        this.dropdownArrow.classList.remove("iti__arrow--up"),
                        document.removeEventListener(
                          "keydown",
                          this._handleKeydownOnDropdown,
                        ),
                        document.documentElement.removeEventListener(
                          "click",
                          this._handleClickOffToClose,
                        ),
                        this.countryList.removeEventListener(
                          "mouseover",
                          this._handleMouseoverCountryList,
                        ),
                        this.countryList.removeEventListener(
                          "click",
                          this._handleClickCountryList,
                        ),
                        this.options.dropdownContainer &&
                          (this.isMobile ||
                            window.removeEventListener(
                              "scroll",
                              this._handleWindowScroll,
                            ),
                          this.dropdown.parentNode &&
                            this.dropdown.parentNode.removeChild(
                              this.dropdown,
                            )),
                        this._trigger("close:countrydropdown"));
                    },
                  },
                  {
                    key: "_scrollTo",
                    value: function (e, t) {
                      var n = this.countryList,
                        i =
                          window.pageYOffset ||
                          document.documentElement.scrollTop,
                        r = n.offsetHeight,
                        a = n.getBoundingClientRect().top + i,
                        o = a + r,
                        s = e.offsetHeight,
                        l = e.getBoundingClientRect().top + i,
                        c = l + s,
                        d = l - a + n.scrollTop,
                        u = r / 2 - s / 2;
                      if (l < a) (t && (d -= u), (n.scrollTop = d));
                      else if (c > o) {
                        t && (d += u);
                        var p = r - s;
                        n.scrollTop = d - p;
                      }
                    },
                  },
                  {
                    key: "_updateDialCode",
                    value: function (e, t) {
                      var n,
                        i = this.telInput.value,
                        r = "+".concat(e);
                      if ("+" === i.charAt(0)) {
                        var a = this._getDialCode(i);
                        n = a ? i.replace(a, r) : r;
                      } else {
                        if (
                          this.options.nationalMode ||
                          this.options.separateDialCode
                        )
                          return;
                        if (i) n = r + i;
                        else {
                          if (!t && this.options.autoHideDialCode) return;
                          n = r;
                        }
                      }
                      this.telInput.value = n;
                    },
                  },
                  {
                    key: "_getDialCode",
                    value: function (e, t) {
                      var n = "";
                      if ("+" === e.charAt(0))
                        for (var i = "", r = 0; r < e.length; r++) {
                          var a = e.charAt(r);
                          if (!isNaN(parseInt(a, 10))) {
                            if (((i += a), t))
                              this.countryCodes[i] && (n = e.substr(0, r + 1));
                            else if (this.dialCodes[i]) {
                              n = e.substr(0, r + 1);
                              break;
                            }
                            if (i.length === this.countryCodeMaxLen) break;
                          }
                        }
                      return n;
                    },
                  },
                  {
                    key: "_getFullNumber",
                    value: function () {
                      var e = this.telInput.value.trim(),
                        t = this.selectedCountryData.dialCode,
                        n = this._getNumeric(e);
                      return (
                        (this.options.separateDialCode &&
                        "+" !== e.charAt(0) &&
                        t &&
                        n
                          ? "+".concat(t)
                          : "") + e
                      );
                    },
                  },
                  {
                    key: "_beforeSetNumber",
                    value: function (e) {
                      var t = e;
                      if (this.options.separateDialCode) {
                        var n = this._getDialCode(t);
                        if (n) {
                          var i =
                            " " ===
                              t[
                                (n = "+".concat(
                                  this.selectedCountryData.dialCode,
                                )).length
                              ] || "-" === t[n.length]
                              ? n.length + 1
                              : n.length;
                          t = t.substr(i);
                        }
                      }
                      return this._cap(t);
                    },
                  },
                  {
                    key: "_triggerCountryChange",
                    value: function () {
                      this._trigger("countrychange");
                    },
                  },
                  {
                    key: "handleAutoCountry",
                    value: function () {
                      "auto" === this.options.initialCountry &&
                        ((this.defaultCountry =
                          window.intlTelInputGlobals.autoCountry),
                        this.telInput.value ||
                          this.setCountry(this.defaultCountry),
                        this.resolveAutoCountryPromise());
                    },
                  },
                  {
                    key: "handleUtils",
                    value: function () {
                      (window.intlTelInputUtils &&
                        (this.telInput.value &&
                          this._updateValFromNumber(this.telInput.value),
                        this._updatePlaceholder()),
                        this.resolveUtilsScriptPromise());
                    },
                  },
                  {
                    key: "destroy",
                    value: function () {
                      var e = this.telInput.form;
                      if (this.options.allowDropdown) {
                        (this._closeDropdown(),
                          this.selectedFlag.removeEventListener(
                            "click",
                            this._handleClickSelectedFlag,
                          ),
                          this.flagsContainer.removeEventListener(
                            "keydown",
                            this._handleFlagsContainerKeydown,
                          ));
                        var t = this._getClosestLabel();
                        t &&
                          t.removeEventListener(
                            "click",
                            this._handleLabelClick,
                          );
                      }
                      (this.hiddenInput &&
                        e &&
                        e.removeEventListener(
                          "submit",
                          this._handleHiddenInputSubmit,
                        ),
                        this.options.autoHideDialCode &&
                          (e &&
                            e.removeEventListener(
                              "submit",
                              this._handleSubmitOrBlurEvent,
                            ),
                          this.telInput.removeEventListener(
                            "blur",
                            this._handleSubmitOrBlurEvent,
                          )),
                        this.telInput.removeEventListener(
                          "keyup",
                          this._handleKeyupEvent,
                        ),
                        this.telInput.removeEventListener(
                          "cut",
                          this._handleClipboardEvent,
                        ),
                        this.telInput.removeEventListener(
                          "paste",
                          this._handleClipboardEvent,
                        ),
                        this.telInput.removeAttribute(
                          "data-intl-tel-input-id",
                        ));
                      var n = this.telInput.parentNode;
                      (n.parentNode.insertBefore(this.telInput, n),
                        n.parentNode.removeChild(n),
                        delete window.intlTelInputGlobals.instances[this.id]);
                    },
                  },
                  {
                    key: "getExtension",
                    value: function () {
                      return window.intlTelInputUtils
                        ? intlTelInputUtils.getExtension(
                            this._getFullNumber(),
                            this.selectedCountryData.iso2,
                          )
                        : "";
                    },
                  },
                  {
                    key: "getNumber",
                    value: function (e) {
                      if (window.intlTelInputUtils) {
                        var t = this.selectedCountryData.iso2;
                        return intlTelInputUtils.formatNumber(
                          this._getFullNumber(),
                          t,
                          e,
                        );
                      }
                      return "";
                    },
                  },
                  {
                    key: "getNumberType",
                    value: function () {
                      return window.intlTelInputUtils
                        ? intlTelInputUtils.getNumberType(
                            this._getFullNumber(),
                            this.selectedCountryData.iso2,
                          )
                        : -99;
                    },
                  },
                  {
                    key: "getSelectedCountryData",
                    value: function () {
                      return this.selectedCountryData;
                    },
                  },
                  {
                    key: "getValidationError",
                    value: function () {
                      if (window.intlTelInputUtils) {
                        var e = this.selectedCountryData.iso2;
                        return intlTelInputUtils.getValidationError(
                          this._getFullNumber(),
                          e,
                        );
                      }
                      return -99;
                    },
                  },
                  {
                    key: "isValidNumber",
                    value: function () {
                      var e = this._getFullNumber().trim(),
                        t = this.options.nationalMode
                          ? this.selectedCountryData.iso2
                          : "";
                      return window.intlTelInputUtils
                        ? intlTelInputUtils.isValidNumber(e, t)
                        : null;
                    },
                  },
                  {
                    key: "setCountry",
                    value: function (e) {
                      var t = e.toLowerCase();
                      this.selectedFlagInner.classList.contains(
                        "iti__".concat(t),
                      ) ||
                        (this._setFlag(t),
                        this._updateDialCode(
                          this.selectedCountryData.dialCode,
                          !1,
                        ),
                        this._triggerCountryChange());
                    },
                  },
                  {
                    key: "setNumber",
                    value: function (e) {
                      var t = this._updateFlagFromNumber(e);
                      (this._updateValFromNumber(e),
                        t && this._triggerCountryChange());
                    },
                  },
                  {
                    key: "setPlaceholderNumberType",
                    value: function (e) {
                      ((this.options.placeholderNumberType = e),
                        this._updatePlaceholder());
                    },
                  },
                ]),
                a && r(i.prototype, a),
                u && r(i, u),
                n
              );
            })();
          a.getCountryData = function () {
            return t;
          };
          var p = function (e, t, n) {
            var i = document.createElement("script");
            ((i.onload = function () {
              (d("handleUtils"), t && t());
            }),
              (i.onerror = function () {
                (d("rejectUtilsScriptPromise"), n && n());
              }),
              (i.className = "iti-load-utils"),
              (i.async = !0),
              (i.src = e),
              document.body.appendChild(i));
          };
          return (
            (a.loadUtils = function (e) {
              if (
                !window.intlTelInputUtils &&
                !window.intlTelInputGlobals.startedLoadingUtilsScript
              ) {
                if (
                  ((window.intlTelInputGlobals.startedLoadingUtilsScript = !0),
                  "undefined" != typeof Promise)
                )
                  return new Promise(function (t, n) {
                    return p(e, t, n);
                  });
                p(e);
              }
              return null;
            }),
            (a.defaults = s),
            (a.version = "17.0.19"),
            function (e, t) {
              var n = new u(e, t);
              return (
                n._init(),
                e.setAttribute("data-intl-tel-input-id", n.id),
                (window.intlTelInputGlobals.instances[n.id] = n),
                n
              );
            }
          );
        })();
      }),
        e.exports ? (e.exports = t()) : (window.intlTelInput = t()));
    },
    11279: function (e, t, n) {
      "use strict";
      var i =
        (this && this.__importDefault) ||
        function (e) {
          return e && e.__esModule ? e : { default: e };
        };
      Object.defineProperty(t, "__esModule", { value: !0 });
      var r = i(n(14847)),
        a = n(14274),
        o = function () {
          var e = document.querySelector(".c-cardClutch_swiper");
          if (e) {
            var t = (0, r.default)({
              container: e,
              options: {
                spaceBetween: 20,
                threshold: 10,
                allowTouchMove: !1,
                pagination: { el: ".swiper-pagination", clickable: !1 },
                autoplay: { delay: 4e3, disableOnInteraction: !1 },
              },
            });
            (t.slideTo(1),
              setTimeout(function () {
                t.slideTo(0);
              }, 100));
          }
        };
      !(function () {
        var e = document.querySelector(".c-megaMenuSec"),
          t = document.querySelector(".l-header"),
          n = null == t ? void 0 : t.querySelectorAll(".-withSubmenu");
        if (e && t && n) {
          var i,
            s,
            l,
            c,
            d,
            u,
            p,
            f,
            h = document.documentElement,
            m = function () {
              var t = e.querySelector(".c-megaMenuSec_mobile_inner"),
                n = e.querySelector(".c-megaMenuSec_scrollCover");
              t &&
                n &&
                t.addEventListener("scroll", function () {
                  t.scrollTop > 0
                    ? n.classList.add("-active")
                    : n.classList.remove("-active");
                });
            };
          (0, a.isTabletRes)()
            ? ((u = t.querySelector(".c-btnHamburger")),
              (p = e.querySelectorAll(".js-collapse")),
              (f = e.querySelectorAll(".c-megaMenuSec_mobile_gradient")),
              null == u ||
                u.addEventListener("click", function () {
                  var t = e.querySelector(".js-collapse.-active"),
                    n = 0;
                  if (h.classList.contains("-menuOpened") && t) {
                    var i = null == t ? void 0 : t.getAttribute("id"),
                      r =
                        null == t
                          ? void 0
                          : t.querySelector('[data-target="'.concat(i, '"]'));
                    ((n = 300),
                      null == t || t.classList.remove("-active"),
                      null == r || r.classList.remove("-active"),
                      null == r || r.setAttribute("style", "height: 0px"),
                      f.forEach(function (e) {
                        e.classList.remove("-active");
                      }));
                  }
                  setTimeout(function () {
                    (h.classList.toggle("-menuOpened"),
                      u.classList.toggle("-active"));
                  }, n);
                }),
              p.forEach(function (e) {
                e.addEventListener("click", function () {
                  (f.forEach(function (t) {
                    e.getAttribute("id") == t.dataset.target &&
                    e.classList.contains("-active")
                      ? t.classList.add("-active")
                      : t.classList.remove("-active");
                  }),
                    e.classList.contains("-active") &&
                      setTimeout(function () {
                        e.scrollIntoView({
                          block: "start",
                          behavior: "smooth",
                        });
                      }, 400));
                });
              }),
              m())
            : ((l = e.querySelector(".c-megaMenuSec_swiper")),
              (c = e.querySelector(".c-megaMenuSec_overlay")),
              (d = function () {
                var t = e.querySelector(".c-cardCareer");
                if (t) {
                  var n = i,
                    r = t.querySelectorAll(".c-cardCareer_photo > div"),
                    a = r.length;
                  (r.forEach(function (e) {
                    e.classList.remove("-active");
                  }),
                    (i = Math.floor(Math.random() * a)));
                  do {
                    i = Math.floor(Math.random() * a);
                  } while (i == n);
                  r[i].classList.add("-active");
                }
              })(),
              l &&
                (s = (0, r.default)({
                  container: l,
                  options: {
                    autoHeight: !0,
                    pagination: !1,
                    navigation: !1,
                    followFinger: !1,
                    grabCursor: !1,
                    keyboard: !1,
                    touchAngle: 0,
                    touchRatio: 0,
                  },
                })),
              n.forEach(function (e) {
                e.addEventListener("click", function () {
                  if (e.classList.contains("-opened"))
                    (h.classList.remove("-menuOpened"),
                      e.classList.remove("-opened"));
                  else {
                    var n = parseInt(e.dataset.index || "0"),
                      i =
                        null == l
                          ? void 0
                          : l.querySelector(".c-megaMenuSec_slide.-active"),
                      r = null == t ? void 0 : t.querySelectorAll(".-opened");
                    (h.classList.add("-menuOpened"),
                      s.slideTo(n, 0),
                      null == r ||
                        r.forEach(function (e) {
                          e.classList.remove("-opened");
                        }),
                      e.classList.add("-opened"),
                      (null == i ? void 0 : i.querySelector(".c-cardCareer")) &&
                        d());
                  }
                });
              }),
              null == c ||
                c.addEventListener("click", function () {
                  var e;
                  (h.classList.remove("-menuOpened"),
                    null === (e = t.querySelector(".-opened")) ||
                      void 0 === e ||
                      e.classList.remove("-opened"));
                }),
              o());
        }
      })();
    },
    12375: (e, t, n) => {
      "use strict";
      function i(e) {
        return (
          null !== e &&
          "object" == typeof e &&
          "constructor" in e &&
          e.constructor === Object
        );
      }
      function r(e, t) {
        (void 0 === e && (e = {}),
          void 0 === t && (t = {}),
          Object.keys(t).forEach((n) => {
            void 0 === e[n]
              ? (e[n] = t[n])
              : i(t[n]) &&
                i(e[n]) &&
                Object.keys(t[n]).length > 0 &&
                r(e[n], t[n]);
          }));
      }
      n.d(t, { a: () => l, g: () => o });
      const a = {
        body: {},
        addEventListener() {},
        removeEventListener() {},
        activeElement: { blur() {}, nodeName: "" },
        querySelector: () => null,
        querySelectorAll: () => [],
        getElementById: () => null,
        createEvent: () => ({ initEvent() {} }),
        createElement: () => ({
          children: [],
          childNodes: [],
          style: {},
          setAttribute() {},
          getElementsByTagName: () => [],
        }),
        createElementNS: () => ({}),
        importNode: () => null,
        location: {
          hash: "",
          host: "",
          hostname: "",
          href: "",
          origin: "",
          pathname: "",
          protocol: "",
          search: "",
        },
      };
      function o() {
        const e = "undefined" != typeof document ? document : {};
        return (r(e, a), e);
      }
      const s = {
        document: a,
        navigator: { userAgent: "" },
        location: {
          hash: "",
          host: "",
          hostname: "",
          href: "",
          origin: "",
          pathname: "",
          protocol: "",
          search: "",
        },
        history: { replaceState() {}, pushState() {}, go() {}, back() {} },
        CustomEvent: function () {
          return this;
        },
        addEventListener() {},
        removeEventListener() {},
        getComputedStyle: () => ({ getPropertyValue: () => "" }),
        Image() {},
        Date() {},
        screen: {},
        setTimeout() {},
        clearTimeout() {},
        matchMedia: () => ({}),
        requestAnimationFrame: (e) =>
          "undefined" == typeof setTimeout ? (e(), null) : setTimeout(e, 0),
        cancelAnimationFrame(e) {
          "undefined" != typeof setTimeout && clearTimeout(e);
        },
      };
      function l() {
        const e = "undefined" != typeof window ? window : {};
        return (r(e, s), e);
      }
    },
    12544: function (e, t, n) {
      "use strict";
      var i,
        r =
          (this && this.__createBinding) ||
          (Object.create
            ? function (e, t, n, i) {
                void 0 === i && (i = n);
                var r = Object.getOwnPropertyDescriptor(t, n);
                ((r &&
                  !("get" in r
                    ? !t.__esModule
                    : r.writable || r.configurable)) ||
                  (r = {
                    enumerable: !0,
                    get: function () {
                      return t[n];
                    },
                  }),
                  Object.defineProperty(e, i, r));
              }
            : function (e, t, n, i) {
                (void 0 === i && (i = n), (e[i] = t[n]));
              }),
        a =
          (this && this.__setModuleDefault) ||
          (Object.create
            ? function (e, t) {
                Object.defineProperty(e, "default", {
                  enumerable: !0,
                  value: t,
                });
              }
            : function (e, t) {
                e.default = t;
              }),
        o =
          (this && this.__importStar) ||
          ((i = function (e) {
            return (
              (i =
                Object.getOwnPropertyNames ||
                function (e) {
                  var t = [];
                  for (var n in e)
                    Object.prototype.hasOwnProperty.call(e, n) &&
                      (t[t.length] = n);
                  return t;
                }),
              i(e)
            );
          }),
          function (e) {
            if (e && e.__esModule) return e;
            var t = {};
            if (null != e)
              for (var n = i(e), o = 0; o < n.length; o++)
                "default" !== n[o] && r(t, e, n[o]);
            return (a(t, e), t);
          });
      Object.defineProperty(t, "__esModule", { value: !0 });
      var s = o(n(79244));
      n(14031);
      var l = n(14274);
      !(function () {
        var e = document.querySelector(".c-clientsSec");
        if (e) {
          var t = e.querySelectorAll(".c-cardClient");
          t.forEach(function (e) {
            var t = e.querySelector(".c-cardClient_desc"),
              n = e.querySelector(".c-cardClient_caseInfo"),
              i = null == t ? void 0 : t.querySelectorAll("[href]"),
              r = 1;
            null == i ||
              i.forEach(function (e) {
                var t,
                  i,
                  a,
                  o =
                    null == n
                      ? void 0
                      : n.querySelector('[data-index="'.concat(r, '"]')),
                  c = null == o ? void 0 : o.querySelector("img"),
                  d =
                    null ===
                      (t = null == o ? void 0 : o.querySelector("div")) ||
                    void 0 === t
                      ? void 0
                      : t.dataset.id,
                  u =
                    null ===
                      (i = null == o ? void 0 : o.querySelector("div")) ||
                    void 0 === i
                      ? void 0
                      : i.dataset.slug;
                if (d && u && "#" !== u)
                  (e.setAttribute("data-id", d),
                    e.setAttribute("data-slug", u),
                    e.setAttribute("data-modal", "miniCase"),
                    e.setAttribute("href", "projects/".concat(u)),
                    e.classList.add("js-modal2Trigger"));
                else {
                  var p = document.createElement("span");
                  ((p.innerHTML = e.innerHTML),
                    null === (a = null == e ? void 0 : e.parentNode) ||
                      void 0 === a ||
                      a.replaceChild(p, e));
                }
                (c &&
                  !(0, l.isTabletRes)() &&
                  (0, s.default)(e, {
                    content: function () {
                      return '<img src="'
                        .concat(c.src, '" alt="')
                        .concat(c.alt, '">');
                    },
                    animation: "shift-away",
                    duration: 200,
                    delay: [0, 100],
                    followCursor: !0,
                    plugins: [s.followCursor],
                    allowHTML: !0,
                  }),
                  (r += 1));
              });
          });
        }
      })();
    },
    14031: (e, t, n) => {
      "use strict";
      n.r(t);
    },
    14274: (e, t) => {
      "use strict";
      (Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.visibiledVideoAutoplay =
          t.wrapNewLines =
          t.getOffset =
          t.slugify =
          t.isTabletRes =
          t.isMobileRes =
            void 0));
      t.isMobileRes = function () {
        return window.innerWidth < 768;
      };
      t.isTabletRes = function () {
        return window.innerWidth <= 991;
      };
      t.slugify = function (e) {
        return e
          .toString()
          .toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/[^\w-]+/g, "")
          .replace(/--+/g, "-")
          .replace(/^-+/, "")
          .replace(/-+$/, "");
      };
      t.getOffset = function (e) {
        var t = e.getBoundingClientRect();
        return { left: t.left + window.scrollX, top: t.top + window.scrollY };
      };
      t.wrapNewLines = function (e, t, n) {
        (void 0 === t && (t = "span"),
          void 0 === n && (n = "new-line"),
          document.querySelectorAll(e).forEach(function (e) {
            var i = e.getBoundingClientRect().width,
              r = e.innerHTML.split(/( )/g);
            ((e.innerHTML = ""),
              r.forEach(function (t) {
                e.innerHTML += "<span>".concat(t, "</span>");
              }));
            var a = [],
              o = [],
              s = 0;
            (e.querySelectorAll("span").forEach(function (e) {
              var t = e.getBoundingClientRect().width;
              s + t <= i - 1
                ? (o.push(e), (s += t))
                : (a.push(o), (s = 0), (o = []).push(e), (s += t));
            }),
              o.length && a.push(o));
            var l = a
              .map(function (e) {
                return "<"
                  .concat(t, " class=")
                  .concat(n, ">")
                  .concat(
                    e
                      .map(function (e) {
                        return e.innerHTML;
                      })
                      .join(""),
                    "</",
                  )
                  .concat(t, ">");
              })
              .join("");
            e.innerHTML = l;
          }));
      };
      document.querySelectorAll(".js-wrapWords").forEach(function (e) {
        e.innerHTML = e.innerHTML.replace(
          /(^|<\/?[^>]+>|\s+)([^\s<]+)/g,
          '$1<span class="word">$2</span>',
        );
      });
      var n = function () {
        var e = 0.01 * window.innerHeight;
        document.documentElement.style.setProperty("--vh", "".concat(e, "px"));
      };
      (window.addEventListener("load", function () {
        n();
      }),
        window.addEventListener("resize", function () {
          n();
        }),
        document.querySelectorAll(".js-anchorLink").forEach(function (e) {
          e.href.includes("#") &&
            (e.href = "".concat(e.href.split("#")[0], "/").concat(e.hash));
        }));
      t.visibiledVideoAutoplay = function (e, t) {
        var n = e.querySelector(".c-video_placeholder");
        new IntersectionObserver(function (i) {
          i[0].isIntersecting &&
            t.ready().then(function () {
              n
                ? setTimeout(function () {
                    (e.classList.add("-isPlaying"), t.play());
                  }, 750)
                : t.play();
            });
        }).observe(e);
      };
    },
    14847: function (e, t, n) {
      "use strict";
      function i(e) {
        return (
          (i =
            "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
              ? function (e) {
                  return typeof e;
                }
              : function (e) {
                  return e &&
                    "function" == typeof Symbol &&
                    e.constructor === Symbol &&
                    e !== Symbol.prototype
                    ? "symbol"
                    : typeof e;
                }),
          i(e)
        );
      }
      var r =
          (this && this.__assign) ||
          function () {
            return (
              (r =
                Object.assign ||
                function (e) {
                  for (var t, n = 1, i = arguments.length; n < i; n++)
                    for (var r in (t = arguments[n]))
                      Object.prototype.hasOwnProperty.call(t, r) &&
                        (e[r] = t[r]);
                  return e;
                }),
              r.apply(this, arguments)
            );
          },
        a =
          (this && this.__importDefault) ||
          function (e) {
            return e && e.__esModule ? e : { default: e };
          };
      Object.defineProperty(t, "__esModule", { value: !0 });
      var o = a(n(51236)),
        s = n(71094);
      o.default.use([
        s.Navigation,
        s.Pagination,
        s.EffectFade,
        s.Mousewheel,
        s.Autoplay,
        s.Grid,
      ]);
      var l = r(
        {
          speed: 400,
          slidesPerView: "auto",
          slideActiveClass: "-active",
          effect: "slide",
          direction: "horizontal",
          navigation: { disabledClass: "-disabled" },
        },
        (function () {
          var e = window.navigator.userAgent,
            t =
              /^((?!chrome|android|crios|fxios|edg|opr|ucbrowser).)*safari/i.test(
                e,
              ),
            n =
              /Macintosh|Mac OS X/i.test(e) && !/Mobile|iP(hone|od|ad)/.test(e);
          if (!t || !n)
            return {
              mousewheel: {
                forceToAxis: !0,
                invert: !1,
                releaseOnEdges: !1,
                touchReleaseOnEdges: !1,
                thresholdDelta: 15,
                thresholdTime: 100,
              },
            };
        })(),
      );
      t.default = function (e) {
        var t = e.options,
          n = e.container,
          a = null,
          s = null,
          c = null,
          d = "rtl" == document.documentElement.getAttribute("dir"),
          u = n.querySelector(".c-swiperPagination"),
          p =
            null == u ? void 0 : u.querySelector(".c-swiperPagination_bullet");
        Array.from(n.children).forEach(function (e) {
          (e.querySelector(".swiper-pagination") &&
            (a = e.querySelector(".swiper-pagination")),
            e.classList.contains("-prev") && (s = e),
            e.classList.contains("-next") && (c = e));
        });
        var f = null != s ? s : void 0,
          h = null != c ? c : void 0,
          m =
            "object" === i(null == t ? void 0 : t.navigation) &&
            null !== t.navigation
              ? t.navigation
              : {},
          v =
            "object" === i(l.navigation) && null !== l.navigation
              ? l.navigation
              : {},
          g = r(r(r({}, v), { prevEl: f, nextEl: h }), m),
          y =
            "object" === i(null == t ? void 0 : t.pagination) &&
            null !== t.pagination
              ? t.pagination
              : {},
          w = r({ el: null != a ? a : void 0, clickable: !0 }, y),
          b = r(
            {
              afterInit: function () {
                var e =
                  null == u
                    ? void 0
                    : u.querySelectorAll(".swiper-pagination-bullet");
                e &&
                  e.length > 0 &&
                  p &&
                  (d &&
                    ((p.style.right = "unset"),
                    (p.style.left = "".concat(
                      (e.length - 1) * e[0].clientWidth,
                      "px",
                    ))),
                  (p.style.width = "".concat(e[0].clientWidth, "px")));
              },
              transitionStart: function () {
                var e =
                  null == u
                    ? void 0
                    : u.querySelector(".swiper-pagination-bullet-active");
                e && p && (p.style.left = "".concat(e.offsetLeft, "px"));
              },
              resize: function () {
                var e =
                  null == u
                    ? void 0
                    : u.querySelector(".swiper-pagination-bullet");
                e && p && (p.style.width = "".concat(e.clientWidth, "px"));
              },
              slideChangeTransitionStart: function (e) {
                var t = function (t) {
                  (e.isBeginning || e.isEnd) &&
                    (t.stopPropagation(), t.preventDefault());
                };
                (n.addEventListener("wheel", t),
                  e.on("slideChangeTransitionEnd", function () {
                    n.removeEventListener("wheel", t);
                  }));
              },
            },
            (null == t ? void 0 : t.on) || {},
          ),
          E = r(r(r({}, l), t), { pagination: w, navigation: g, on: b });
        return new o.default(n, E);
      };
    },
    17044: (e, t, n) => {
      "use strict";
      n.d(t, {
        a: () => S,
        b: () => g,
        c: () => v,
        d: () => s,
        e: () => h,
        f: () => T,
        g: () => f,
        h: () => E,
        i: () => r,
        j: () => l,
        k: () => x,
        l: () => c,
        m: () => L,
        n: () => o,
        o: () => b,
        p: () => w,
        q: () => y,
        r: () => p,
        s: () => u,
        t: () => m,
        u: () => d,
        v: () => a,
      });
      var i = n(12375);
      function r(e) {
        return (
          void 0 === e && (e = ""),
          e
            .trim()
            .split(" ")
            .filter((e) => !!e.trim())
        );
      }
      function a(e) {
        const t = e;
        Object.keys(t).forEach((e) => {
          try {
            t[e] = null;
          } catch (e) {}
          try {
            delete t[e];
          } catch (e) {}
        });
      }
      function o(e, t) {
        return (void 0 === t && (t = 0), setTimeout(e, t));
      }
      function s() {
        return Date.now();
      }
      function l(e, t) {
        void 0 === t && (t = "x");
        const n = (0, i.a)();
        let r, a, o;
        const s = (function (e) {
          const t = (0, i.a)();
          let n;
          return (
            t.getComputedStyle && (n = t.getComputedStyle(e, null)),
            !n && e.currentStyle && (n = e.currentStyle),
            n || (n = e.style),
            n
          );
        })(e);
        return (
          n.WebKitCSSMatrix
            ? ((a = s.transform || s.webkitTransform),
              a.split(",").length > 6 &&
                (a = a
                  .split(", ")
                  .map((e) => e.replace(",", "."))
                  .join(", ")),
              (o = new n.WebKitCSSMatrix("none" === a ? "" : a)))
            : ((o =
                s.MozTransform ||
                s.OTransform ||
                s.MsTransform ||
                s.msTransform ||
                s.transform ||
                s
                  .getPropertyValue("transform")
                  .replace("translate(", "matrix(1, 0, 0, 1,")),
              (r = o.toString().split(","))),
          "x" === t &&
            (a = n.WebKitCSSMatrix
              ? o.m41
              : 16 === r.length
                ? parseFloat(r[12])
                : parseFloat(r[4])),
          "y" === t &&
            (a = n.WebKitCSSMatrix
              ? o.m42
              : 16 === r.length
                ? parseFloat(r[13])
                : parseFloat(r[5])),
          a || 0
        );
      }
      function c(e) {
        return (
          "object" == typeof e &&
          null !== e &&
          e.constructor &&
          "Object" === Object.prototype.toString.call(e).slice(8, -1)
        );
      }
      function d() {
        const e = Object(arguments.length <= 0 ? void 0 : arguments[0]),
          t = ["__proto__", "constructor", "prototype"];
        for (let i = 1; i < arguments.length; i += 1) {
          const r = i < 0 || arguments.length <= i ? void 0 : arguments[i];
          if (
            null != r &&
            ((n = r),
            !("undefined" != typeof window && void 0 !== window.HTMLElement
              ? n instanceof HTMLElement
              : n && (1 === n.nodeType || 11 === n.nodeType)))
          ) {
            const n = Object.keys(Object(r)).filter((e) => t.indexOf(e) < 0);
            for (let t = 0, i = n.length; t < i; t += 1) {
              const i = n[t],
                a = Object.getOwnPropertyDescriptor(r, i);
              void 0 !== a &&
                a.enumerable &&
                (c(e[i]) && c(r[i])
                  ? r[i].__swiper__
                    ? (e[i] = r[i])
                    : d(e[i], r[i])
                  : !c(e[i]) && c(r[i])
                    ? ((e[i] = {}),
                      r[i].__swiper__ ? (e[i] = r[i]) : d(e[i], r[i]))
                    : (e[i] = r[i]));
            }
          }
        }
        var n;
        return e;
      }
      function u(e, t, n) {
        e.style.setProperty(t, n);
      }
      function p(e) {
        let { swiper: t, targetPosition: n, side: r } = e;
        const a = (0, i.a)(),
          o = -t.translate;
        let s,
          l = null;
        const c = t.params.speed;
        ((t.wrapperEl.style.scrollSnapType = "none"),
          a.cancelAnimationFrame(t.cssModeFrameID));
        const d = n > o ? "next" : "prev",
          u = (e, t) => ("next" === d && e >= t) || ("prev" === d && e <= t),
          p = () => {
            ((s = new Date().getTime()), null === l && (l = s));
            const e = Math.max(Math.min((s - l) / c, 1), 0),
              i = 0.5 - Math.cos(e * Math.PI) / 2;
            let d = o + i * (n - o);
            if ((u(d, n) && (d = n), t.wrapperEl.scrollTo({ [r]: d }), u(d, n)))
              return (
                (t.wrapperEl.style.overflow = "hidden"),
                (t.wrapperEl.style.scrollSnapType = ""),
                setTimeout(() => {
                  ((t.wrapperEl.style.overflow = ""),
                    t.wrapperEl.scrollTo({ [r]: d }));
                }),
                void a.cancelAnimationFrame(t.cssModeFrameID)
              );
            t.cssModeFrameID = a.requestAnimationFrame(p);
          };
        p();
      }
      function f(e) {
        return (
          e.querySelector(".swiper-slide-transform") ||
          (e.shadowRoot &&
            e.shadowRoot.querySelector(".swiper-slide-transform")) ||
          e
        );
      }
      function h(e, t) {
        return (
          void 0 === t && (t = ""),
          [...e.children].filter((e) => e.matches(t))
        );
      }
      function m(e) {
        try {
          return void console.warn(e);
        } catch (e) {}
      }
      function v(e, t) {
        void 0 === t && (t = []);
        const n = document.createElement(e);
        return (n.classList.add(...(Array.isArray(t) ? t : r(t))), n);
      }
      function g(e) {
        const t = (0, i.a)(),
          n = (0, i.g)(),
          r = e.getBoundingClientRect(),
          a = n.body,
          o = e.clientTop || a.clientTop || 0,
          s = e.clientLeft || a.clientLeft || 0,
          l = e === t ? t.scrollY : e.scrollTop,
          c = e === t ? t.scrollX : e.scrollLeft;
        return { top: r.top + l - o, left: r.left + c - s };
      }
      function y(e, t) {
        const n = [];
        for (; e.previousElementSibling; ) {
          const i = e.previousElementSibling;
          (t ? i.matches(t) && n.push(i) : n.push(i), (e = i));
        }
        return n;
      }
      function w(e, t) {
        const n = [];
        for (; e.nextElementSibling; ) {
          const i = e.nextElementSibling;
          (t ? i.matches(t) && n.push(i) : n.push(i), (e = i));
        }
        return n;
      }
      function b(e, t) {
        return (0, i.a)().getComputedStyle(e, null).getPropertyValue(t);
      }
      function E(e) {
        let t,
          n = e;
        if (n) {
          for (t = 0; null !== (n = n.previousSibling); )
            1 === n.nodeType && (t += 1);
          return t;
        }
      }
      function S(e, t) {
        const n = [];
        let i = e.parentElement;
        for (; i; )
          (t ? i.matches(t) && n.push(i) : n.push(i), (i = i.parentElement));
        return n;
      }
      function x(e, t) {
        t &&
          e.addEventListener("transitionend", function n(i) {
            i.target === e &&
              (t.call(e, i), e.removeEventListener("transitionend", n));
          });
      }
      function T(e, t, n) {
        const r = (0, i.a)();
        return n
          ? e["width" === t ? "offsetWidth" : "offsetHeight"] +
              parseFloat(
                r
                  .getComputedStyle(e, null)
                  .getPropertyValue(
                    "width" === t ? "margin-right" : "margin-top",
                  ),
              ) +
              parseFloat(
                r
                  .getComputedStyle(e, null)
                  .getPropertyValue(
                    "width" === t ? "margin-left" : "margin-bottom",
                  ),
              )
          : e.offsetWidth;
      }
      function L(e) {
        return (Array.isArray(e) ? e : [e]).filter((e) => !!e);
      }
    },
    17197: (e) => {
      (window,
        (e.exports = (function (e) {
          var t = {};
          function n(i) {
            if (t[i]) return t[i].exports;
            var r = (t[i] = { i, l: !1, exports: {} });
            return (
              e[i].call(r.exports, r, r.exports, n),
              (r.l = !0),
              r.exports
            );
          }
          return (
            (n.m = e),
            (n.c = t),
            (n.d = function (e, t, i) {
              n.o(e, t) ||
                Object.defineProperty(e, t, { enumerable: !0, get: i });
            }),
            (n.r = function (e) {
              ("undefined" != typeof Symbol &&
                Symbol.toStringTag &&
                Object.defineProperty(e, Symbol.toStringTag, {
                  value: "Module",
                }),
                Object.defineProperty(e, "__esModule", { value: !0 }));
            }),
            (n.t = function (e, t) {
              if ((1 & t && (e = n(e)), 8 & t)) return e;
              if (4 & t && "object" == typeof e && e && e.__esModule) return e;
              var i = Object.create(null);
              if (
                (n.r(i),
                Object.defineProperty(i, "default", {
                  enumerable: !0,
                  value: e,
                }),
                2 & t && "string" != typeof e)
              )
                for (var r in e)
                  n.d(
                    i,
                    r,
                    function (t) {
                      return e[t];
                    }.bind(null, r),
                  );
              return i;
            }),
            (n.n = function (e) {
              var t =
                e && e.__esModule
                  ? function () {
                      return e.default;
                    }
                  : function () {
                      return e;
                    };
              return (n.d(t, "a", t), t);
            }),
            (n.o = function (e, t) {
              return Object.prototype.hasOwnProperty.call(e, t);
            }),
            (n.p = ""),
            n((n.s = 0))
          );
        })([
          function (e, t, n) {
            "use strict";
            (n.r(t),
              n.d(t, "default", function () {
                return S;
              }));
            var i = function () {
              return (
                Element.prototype.closest && "IntersectionObserver" in window
              );
            };
            function r(e, t) {
              for (var n = 0; n < t.length; n++) {
                var i = t[n];
                ((i.enumerable = i.enumerable || !1),
                  (i.configurable = !0),
                  "value" in i && (i.writable = !0),
                  Object.defineProperty(e, i.key, i));
              }
            }
            var a = new ((function () {
                function e() {
                  (!(function (e, t) {
                    if (!(e instanceof t))
                      throw new TypeError("Cannot call a class as a function");
                  })(this, e),
                    (this.positions = { top: 0, bottom: 0, height: 0 }));
                }
                var t, n, i;
                return (
                  (t = e),
                  (n = [
                    {
                      key: "setViewportTop",
                      value: function (e) {
                        return (
                          (this.positions.top = e
                            ? e.scrollTop
                            : window.pageYOffset),
                          this.positions
                        );
                      },
                    },
                    {
                      key: "setViewportBottom",
                      value: function () {
                        return (
                          (this.positions.bottom =
                            this.positions.top + this.positions.height),
                          this.positions
                        );
                      },
                    },
                    {
                      key: "setViewportAll",
                      value: function (e) {
                        return (
                          (this.positions.top = e
                            ? e.scrollTop
                            : window.pageYOffset),
                          (this.positions.height = e
                            ? e.clientHeight
                            : document.documentElement.clientHeight),
                          (this.positions.bottom =
                            this.positions.top + this.positions.height),
                          this.positions
                        );
                      },
                    },
                  ]) && r(t.prototype, n),
                  i && r(t, i),
                  e
                );
              })())(),
              o = function (e) {
                return NodeList.prototype.isPrototypeOf(e) ||
                  HTMLCollection.prototype.isPrototypeOf(e)
                  ? Array.from(e)
                  : "string" == typeof e || e instanceof String
                    ? document.querySelectorAll(e)
                    : [e];
              },
              s = (function () {
                for (
                  var e,
                    t =
                      "transform webkitTransform mozTransform oTransform msTransform".split(
                        " ",
                      ),
                    n = 0;
                  void 0 === e;
                )
                  ((e =
                    void 0 !== document.createElement("div").style[t[n]]
                      ? t[n]
                      : void 0),
                    (n += 1));
                return e;
              })(),
              l = function (e) {
                return (
                  ("img" !== e.tagName.toLowerCase() &&
                    "picture" !== e.tagName.toLowerCase()) ||
                  (!!e &&
                    !!e.complete &&
                    (void 0 === e.naturalWidth || 0 !== e.naturalWidth))
                );
              };
            function c(e) {
              return (
                (function (e) {
                  if (Array.isArray(e)) return d(e);
                })(e) ||
                (function (e) {
                  if (
                    "undefined" != typeof Symbol &&
                    Symbol.iterator in Object(e)
                  )
                    return Array.from(e);
                })(e) ||
                (function (e, t) {
                  if (e) {
                    if ("string" == typeof e) return d(e, t);
                    var n = Object.prototype.toString.call(e).slice(8, -1);
                    return (
                      "Object" === n &&
                        e.constructor &&
                        (n = e.constructor.name),
                      "Map" === n || "Set" === n
                        ? Array.from(e)
                        : "Arguments" === n ||
                            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                          ? d(e, t)
                          : void 0
                    );
                  }
                })(e) ||
                (function () {
                  throw new TypeError(
                    "Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                  );
                })()
              );
            }
            function d(e, t) {
              (null == t || t > e.length) && (t = e.length);
              for (var n = 0, i = new Array(t); n < t; n++) i[n] = e[n];
              return i;
            }
            function u(e, t) {
              for (var n = 0; n < t.length; n++) {
                var i = t[n];
                ((i.enumerable = i.enumerable || !1),
                  (i.configurable = !0),
                  "value" in i && (i.writable = !0),
                  Object.defineProperty(e, i.key, i));
              }
            }
            var p = (function () {
              function e(t, n) {
                var i = this;
                (!(function (e, t) {
                  if (!(e instanceof t))
                    throw new TypeError("Cannot call a class as a function");
                })(this, e),
                  (this.element = t),
                  (this.elementContainer = t),
                  (this.settings = n),
                  (this.isVisible = !0),
                  (this.isInit = !1),
                  (this.oldTranslateValue = -1),
                  (this.init = this.init.bind(this)),
                  (this.customWrapper =
                    this.settings.customWrapper &&
                    this.element.closest(this.settings.customWrapper)
                      ? this.element.closest(this.settings.customWrapper)
                      : null),
                  l(t)
                    ? this.init()
                    : this.element.addEventListener("load", function () {
                        setTimeout(function () {
                          i.init(!0);
                        }, 50);
                      }));
              }
              var t, n, i;
              return (
                (t = e),
                (n = [
                  {
                    key: "init",
                    value: function (e) {
                      var t = this;
                      this.isInit ||
                        (e && (this.rangeMax = null),
                        this.element.closest(".simpleParallax") ||
                          (!1 === this.settings.overflow &&
                            this.wrapElement(this.element),
                          this.setTransformCSS(),
                          this.getElementOffset(),
                          this.intersectionObserver(),
                          this.getTranslateValue(),
                          this.animate(),
                          this.settings.delay > 0
                            ? setTimeout(function () {
                                (t.setTransitionCSS(),
                                  t.elementContainer.classList.add(
                                    "simple-parallax-initialized",
                                  ));
                              }, 10)
                            : this.elementContainer.classList.add(
                                "simple-parallax-initialized",
                              ),
                          (this.isInit = !0)));
                    },
                  },
                  {
                    key: "wrapElement",
                    value: function () {
                      var e = this.element.closest("picture") || this.element,
                        t = this.customWrapper || document.createElement("div");
                      (t.classList.add("simpleParallax"),
                        (t.style.overflow = "hidden"),
                        this.customWrapper ||
                          (e.parentNode.insertBefore(t, e), t.appendChild(e)),
                        (this.elementContainer = t));
                    },
                  },
                  {
                    key: "unWrapElement",
                    value: function () {
                      var e = this.elementContainer;
                      this.customWrapper
                        ? (e.classList.remove("simpleParallax"),
                          (e.style.overflow = ""))
                        : e.replaceWith.apply(e, c(e.childNodes));
                    },
                  },
                  {
                    key: "setTransformCSS",
                    value: function () {
                      (!1 === this.settings.overflow &&
                        (this.element.style[s] = "scale(".concat(
                          this.settings.scale,
                          ")",
                        )),
                        (this.element.style.willChange = "transform"));
                    },
                  },
                  {
                    key: "setTransitionCSS",
                    value: function () {
                      this.element.style.transition = "transform "
                        .concat(this.settings.delay, "s ")
                        .concat(this.settings.transition);
                    },
                  },
                  {
                    key: "unSetStyle",
                    value: function () {
                      ((this.element.style.willChange = ""),
                        (this.element.style[s] = ""),
                        (this.element.style.transition = ""));
                    },
                  },
                  {
                    key: "getElementOffset",
                    value: function () {
                      var e = this.elementContainer.getBoundingClientRect();
                      if (
                        ((this.elementHeight = e.height),
                        (this.elementTop = e.top + a.positions.top),
                        this.settings.customContainer)
                      ) {
                        var t =
                          this.settings.customContainer.getBoundingClientRect();
                        this.elementTop = e.top - t.top + a.positions.top;
                      }
                      this.elementBottom = this.elementHeight + this.elementTop;
                    },
                  },
                  {
                    key: "buildThresholdList",
                    value: function () {
                      for (var e = [], t = 1; t <= this.elementHeight; t++) {
                        var n = t / this.elementHeight;
                        e.push(n);
                      }
                      return e;
                    },
                  },
                  {
                    key: "intersectionObserver",
                    value: function () {
                      var e = {
                        root: null,
                        threshold: this.buildThresholdList(),
                      };
                      ((this.observer = new IntersectionObserver(
                        this.intersectionObserverCallback.bind(this),
                        e,
                      )),
                        this.observer.observe(this.element));
                    },
                  },
                  {
                    key: "intersectionObserverCallback",
                    value: function (e) {
                      var t = this;
                      e.forEach(function (e) {
                        e.isIntersecting
                          ? (t.isVisible = !0)
                          : (t.isVisible = !1);
                      });
                    },
                  },
                  {
                    key: "checkIfVisible",
                    value: function () {
                      return (
                        this.elementBottom > a.positions.top &&
                        this.elementTop < a.positions.bottom
                      );
                    },
                  },
                  {
                    key: "getRangeMax",
                    value: function () {
                      var e = this.element.clientHeight;
                      this.rangeMax = e * this.settings.scale - e;
                    },
                  },
                  {
                    key: "getTranslateValue",
                    value: function () {
                      var e = (
                        (a.positions.bottom - this.elementTop) /
                        ((a.positions.height + this.elementHeight) / 100)
                      ).toFixed(1);
                      return (
                        (e = Math.min(100, Math.max(0, e))),
                        0 !== this.settings.maxTransition &&
                          e > this.settings.maxTransition &&
                          (e = this.settings.maxTransition),
                        this.oldPercentage !== e &&
                          (this.rangeMax || this.getRangeMax(),
                          (this.translateValue = (
                            (e / 100) * this.rangeMax -
                            this.rangeMax / 2
                          ).toFixed(0)),
                          this.oldTranslateValue !== this.translateValue &&
                            ((this.oldPercentage = e),
                            (this.oldTranslateValue = this.translateValue),
                            !0))
                      );
                    },
                  },
                  {
                    key: "animate",
                    value: function () {
                      var e,
                        t = 0,
                        n = 0;
                      ((this.settings.orientation.includes("left") ||
                        this.settings.orientation.includes("right")) &&
                        (n = "".concat(
                          this.settings.orientation.includes("left")
                            ? -1 * this.translateValue
                            : this.translateValue,
                          "px",
                        )),
                        (this.settings.orientation.includes("up") ||
                          this.settings.orientation.includes("down")) &&
                          (t = "".concat(
                            this.settings.orientation.includes("up")
                              ? -1 * this.translateValue
                              : this.translateValue,
                            "px",
                          )),
                        (e =
                          !1 === this.settings.overflow
                            ? "translate3d("
                                .concat(n, ", ")
                                .concat(t, ", 0) scale(")
                                .concat(this.settings.scale, ")")
                            : "translate3d(".concat(n, ", ").concat(t, ", 0)")),
                        (this.element.style[s] = e));
                    },
                  },
                ]) && u(t.prototype, n),
                i && u(t, i),
                e
              );
            })();
            function f(e) {
              return (
                (function (e) {
                  if (Array.isArray(e)) return v(e);
                })(e) ||
                (function (e) {
                  if (
                    "undefined" != typeof Symbol &&
                    Symbol.iterator in Object(e)
                  )
                    return Array.from(e);
                })(e) ||
                m(e) ||
                (function () {
                  throw new TypeError(
                    "Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                  );
                })()
              );
            }
            function h(e, t) {
              return (
                (function (e) {
                  if (Array.isArray(e)) return e;
                })(e) ||
                (function (e, t) {
                  if (
                    "undefined" != typeof Symbol &&
                    Symbol.iterator in Object(e)
                  ) {
                    var n = [],
                      i = !0,
                      r = !1,
                      a = void 0;
                    try {
                      for (
                        var o, s = e[Symbol.iterator]();
                        !(i = (o = s.next()).done) &&
                        (n.push(o.value), !t || n.length !== t);
                        i = !0
                      );
                    } catch (e) {
                      ((r = !0), (a = e));
                    } finally {
                      try {
                        i || null == s.return || s.return();
                      } finally {
                        if (r) throw a;
                      }
                    }
                    return n;
                  }
                })(e, t) ||
                m(e, t) ||
                (function () {
                  throw new TypeError(
                    "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                  );
                })()
              );
            }
            function m(e, t) {
              if (e) {
                if ("string" == typeof e) return v(e, t);
                var n = Object.prototype.toString.call(e).slice(8, -1);
                return (
                  "Object" === n && e.constructor && (n = e.constructor.name),
                  "Map" === n || "Set" === n
                    ? Array.from(e)
                    : "Arguments" === n ||
                        /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                      ? v(e, t)
                      : void 0
                );
              }
            }
            function v(e, t) {
              (null == t || t > e.length) && (t = e.length);
              for (var n = 0, i = new Array(t); n < t; n++) i[n] = e[n];
              return i;
            }
            function g(e, t) {
              for (var n = 0; n < t.length; n++) {
                var i = t[n];
                ((i.enumerable = i.enumerable || !1),
                  (i.configurable = !0),
                  "value" in i && (i.writable = !0),
                  Object.defineProperty(e, i.key, i));
              }
            }
            var y,
              w,
              b = !1,
              E = [],
              S = (function () {
                function e(t, n) {
                  if (
                    ((function (e, t) {
                      if (!(e instanceof t))
                        throw new TypeError(
                          "Cannot call a class as a function",
                        );
                    })(this, e),
                    t && i())
                  ) {
                    if (
                      ((this.elements = o(t)),
                      (this.defaults = {
                        delay: 0,
                        orientation: "up",
                        scale: 1.3,
                        overflow: !1,
                        transition: "cubic-bezier(0,0,0,1)",
                        customContainer: "",
                        customWrapper: "",
                        maxTransition: 0,
                      }),
                      (this.settings = Object.assign(this.defaults, n)),
                      this.settings.customContainer)
                    ) {
                      var r = h(o(this.settings.customContainer), 1);
                      this.customContainer = r[0];
                    }
                    ((this.lastPosition = -1),
                      (this.resizeIsDone = this.resizeIsDone.bind(this)),
                      (this.refresh = this.refresh.bind(this)),
                      (this.proceedRequestAnimationFrame =
                        this.proceedRequestAnimationFrame.bind(this)),
                      this.init());
                  }
                }
                var t, n, r;
                return (
                  (t = e),
                  (n = [
                    {
                      key: "init",
                      value: function () {
                        var e = this;
                        (a.setViewportAll(this.customContainer),
                          (E = [].concat(
                            f(
                              this.elements.map(function (t) {
                                return new p(t, e.settings);
                              }),
                            ),
                            f(E),
                          )),
                          b ||
                            (this.proceedRequestAnimationFrame(),
                            window.addEventListener(
                              "resize",
                              this.resizeIsDone,
                            ),
                            (b = !0)));
                      },
                    },
                    {
                      key: "resizeIsDone",
                      value: function () {
                        (clearTimeout(w), (w = setTimeout(this.refresh, 200)));
                      },
                    },
                    {
                      key: "proceedRequestAnimationFrame",
                      value: function () {
                        var e = this;
                        (a.setViewportTop(this.customContainer),
                          this.lastPosition !== a.positions.top
                            ? (a.setViewportBottom(),
                              E.forEach(function (t) {
                                e.proceedElement(t);
                              }),
                              (y = window.requestAnimationFrame(
                                this.proceedRequestAnimationFrame,
                              )),
                              (this.lastPosition = a.positions.top))
                            : (y = window.requestAnimationFrame(
                                this.proceedRequestAnimationFrame,
                              )));
                      },
                    },
                    {
                      key: "proceedElement",
                      value: function (e) {
                        (this.customContainer
                          ? e.checkIfVisible()
                          : e.isVisible) &&
                          e.getTranslateValue() &&
                          e.animate();
                      },
                    },
                    {
                      key: "refresh",
                      value: function () {
                        (a.setViewportAll(this.customContainer),
                          E.forEach(function (e) {
                            (e.getElementOffset(), e.getRangeMax());
                          }),
                          (this.lastPosition = -1));
                      },
                    },
                    {
                      key: "destroy",
                      value: function () {
                        var e = this,
                          t = [];
                        ((E = E.filter(function (n) {
                          return e.elements.includes(n.element)
                            ? (t.push(n), !1)
                            : n;
                        })),
                          t.forEach(function (t) {
                            (t.unSetStyle(),
                              !1 === e.settings.overflow && t.unWrapElement());
                          }),
                          E.length ||
                            (window.cancelAnimationFrame(y),
                            window.removeEventListener("resize", this.refresh),
                            (b = !1)));
                      },
                    },
                  ]) && g(t.prototype, n),
                  r && g(t, r),
                  e
                );
              })();
          },
        ]).default));
    },
    17533: (e, t) => {
      "use strict";
      (Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.ctaButtons = void 0));
      ((t.ctaButtons = function () {
        var e = document.querySelector(".c-miniCaseSec");
        e &&
          e.querySelectorAll(".c-miniCaseSec_cta .c-btn").forEach(function (e) {
            var t,
              n,
              i = e.getAttribute("href");
            if (null == i ? void 0 : i.includes("vimeo.com")) {
              null === (t = e.querySelector(".c-icon")) ||
                void 0 === t ||
                t.remove();
              var r =
                null === (n = i.match(/[0-9]/g)) || void 0 === n
                  ? void 0
                  : n.toString().replace(/,/g, "");
              r &&
                (e.classList.add("js-vimeoModal"),
                e.removeAttribute("href"),
                e.setAttribute("data-video", r),
                e.setAttribute("data-micromodal-trigger", "modalVimeo"),
                e.setAttribute("controls", ""),
                e.setAttribute("autoplay", ""));
            }
          });
      }),
        (0, t.ctaButtons)());
    },
    18923: (e, t, n) => {
      "use strict";
      Object.defineProperty(t, "__esModule", { value: !0 });
      var i,
        r = n(14274);
      (i = document.querySelector(".c-infoBelt:not(.-alt)")) &&
        (setTimeout(function () {
          i.removeAttribute("style");
        }, 200),
        (0, r.isTabletRes)() ||
          window.addEventListener("scroll", function () {
            (window.pageYOffset || document.documentElement.scrollTop) > 100
              ? i.classList.add("-hidden")
              : i.classList.remove("-hidden");
          }));
    },
    21861: () => {
      "use strict";
      !(function () {
        var e = document.querySelectorAll(".js-collapse"),
          t = function (e) {
            var t = e.closest(".js-collapse"),
              n = t.querySelector("[data-target]");
            (t.classList.remove("-active"),
              n &&
                ((n.style.height = "".concat(0, "px")),
                n.classList.remove("-active")));
          },
          n = function (e) {
            var t = e.closest(".js-collapse"),
              n = t.querySelector("[data-target]");
            (t.classList.add("-active"),
              n &&
                ((n.style.height = "".concat(n.scrollHeight, "px")),
                n.classList.add("-active")));
          },
          i = function (e) {
            setTimeout(function () {
              var t = e.scrollHeight;
              0 === t ? i(e) : (e.style.height = "".concat(t, "px"));
            }, 10);
          };
        (e.forEach(function (e) {
          var i = e.querySelector(".js-collapse-trigger, .c-collapse_header");
          null == i ||
            i.addEventListener("click", function (e) {
              return (function (e) {
                var i;
                e.preventDefault();
                var r = e.target,
                  a = r.closest(".js-collapse"),
                  o =
                    null === (i = a.parentNode) || void 0 === i
                      ? void 0
                      : i.querySelectorAll(".js-collapse"),
                  s = a.dataset.image,
                  l = document.querySelectorAll(".js-collapseImages"),
                  c = "true" === a.dataset.scroll;
                (l.forEach(function (e) {
                  var t;
                  if (s && e) {
                    if (a.hasAttribute("data-imageFamily")) {
                      var n = a.getAttribute("data-imageFamily");
                      e.querySelectorAll(
                        "[data-imageFamily=".concat(n, "]"),
                      ).forEach(function (e) {
                        e.classList.remove("-active");
                      });
                    } else
                      e.querySelectorAll("[data-image]").forEach(function (e) {
                        e.classList.remove("-active");
                      });
                    null ===
                      (t = e.querySelector('[data-image="'.concat(s, '"]'))) ||
                      void 0 === t ||
                      t.classList.add("-active");
                  }
                }),
                  a.classList.contains("-active")
                    ? t(r)
                    : (n(r),
                      c &&
                        setTimeout(function () {
                          (a.scrollIntoView({ behavior: "smooth" }),
                            document.documentElement.classList.add(
                              "is-collapsing",
                            ));
                        }, 300)),
                  o &&
                    o.length > 0 &&
                    o.forEach(function (e) {
                      e !== a && t(e);
                    }));
              })(e);
            });
        }),
          window.addEventListener("resize", function () {
            e.forEach(function (e) {
              var r = e.id.trim(),
                a = e.querySelector('[data-target="'.concat(r, '"]')),
                o =
                  "desktop" === e.dataset.collapseDisable &&
                  window.innerWidth > 992;
              a &&
                !o &&
                (e.classList.contains("-active")
                  ? (n(a), a.removeAttribute("style"), i(a))
                  : t(a));
            });
          }));
        var r = document.createEvent("Event");
        (r.initEvent("resize", !1, !0), window.dispatchEvent(r));
      })();
    },
    22210: () => {
      "use strict";
      var e;
      (e = document.querySelectorAll(".js-showMore")).length &&
        e.forEach(function (e) {
          var t = e.dataset.target_more;
          t &&
            e.addEventListener("click", function () {
              var n = document.querySelector(
                '[data-handler_more="'.concat(t, '"]'),
              );
              (n && (n.style.display = "block"), (e.style.display = "none"));
            });
        });
    },
    23574: () => {
      "use strict";
      !(function () {
        var e = document.querySelectorAll(".js-tabs");
        if (e) {
          var t = document.querySelector("[data-tabs=contactForm]"),
            n = function (e) {
              var t, n;
              (null === (t = e.querySelector("[data-tab_id].-active")) ||
                void 0 === t ||
                t.classList.remove("-active"),
                null === (n = e.querySelector("[data-target].-active")) ||
                  void 0 === n ||
                  n.classList.remove("-active"));
            },
            i = function (e, t) {
              var n, i;
              (null ===
                (n = e.querySelector("[data-tab_id~=".concat(t, "]"))) ||
                void 0 === n ||
                n.classList.add("-active"),
                null ===
                  (i = e.querySelector("[data-target~=".concat(t, "]"))) ||
                  void 0 === i ||
                  i.classList.add("-active"));
            };
          e.forEach(function (e) {
            e.querySelectorAll("[data-target]").forEach(function (r) {
              r.addEventListener("click", function (a) {
                a.preventDefault();
                var o = r.dataset.target || "";
                (n(e),
                  i(e, o),
                  t &&
                    "team" == e.dataset.tabs &&
                    "career" != o &&
                    (n(t), i(t, o)));
              });
            });
          });
        }
      })();
    },
    26290: () => {
      "use strict";
      !(function () {
        var e = document.querySelector(".js-contentFilters");
        if (e) {
          var t = e.querySelectorAll(".c-btn"),
            n = document.querySelectorAll(".js-element");
          t.forEach(function (e) {
            e.addEventListener("click", function () {
              var i = e.dataset.target;
              e.classList.contains("-active") ||
                (n.forEach(function (e) {
                  (e.classList.remove("-animated"),
                    "all" == i
                      ? (e.classList.add("-active"),
                        setTimeout(function () {
                          e.classList.add("-animated");
                        }, 100))
                      : (e.classList.remove("-active"),
                        e.dataset.category == i &&
                          (e.classList.add("-active"),
                          setTimeout(function () {
                            e.classList.add("-animated");
                          }, 100))));
                }),
                t.forEach(function (e) {
                  e.classList.remove("-active");
                }),
                e.classList.add("-active"));
            });
          });
        }
      })();
    },
    26580: function (e, t, n) {
      "use strict";
      var i =
        (this && this.__importDefault) ||
        function (e) {
          return e && e.__esModule ? e : { default: e };
        };
      Object.defineProperty(t, "__esModule", { value: !0 });
      var r = i(n(79244));
      n(51909);
      var a = function (e, t) {
          for (
            var n = "?",
              i = function (t) {
                if (e[t].size > 0) {
                  var i = 0;
                  ("?" !== n && (n += "&"),
                    0 === t && (n += "industries="),
                    1 === t && (n += "products="),
                    2 === t && (n += "services="),
                    e[t].forEach(function (e) {
                      (i > 0 && (n += ","), (n += e.toString()), i++);
                    }));
                }
              },
              r = 0;
            r < 3;
            r++
          )
            i(r);
          (t.forEach(function (e, t) {
            ("?" === n || n.endsWith("&") || (n += "&"),
              (n += "".concat(t, "=").concat(e)));
          }),
            window.history.replaceState("", "", window.location.pathname + n));
        },
        o = function () {
          var e = document.querySelector(".js-dropdown-sort"),
            t = document.querySelector(".l-main.-projects"),
            n = document.querySelector(".c-projectsSec_row.-projects"),
            i =
              null == n
                ? void 0
                : n.querySelectorAll(".c-projectsSec_col.-item");
          if (e && t && i) {
            var a = e.querySelector(".js-dropdown-sort-control"),
              o =
                null == a
                  ? void 0
                  : a.querySelector(".c-dropdown_controlLabel"),
              s = e.querySelector(".js-dropdown-filter-list"),
              l =
                null == s ? void 0 : s.querySelectorAll(".c-dropdown_listElem"),
              c = null == s ? void 0 : s.querySelectorAll(".js-dropdown-close");
            if (a && o && s && l) {
              var d = [];
              i.forEach(function (e) {
                var t,
                  n =
                    null === (t = e.querySelector(".t-text")) || void 0 === t
                      ? void 0
                      : t.textContent;
                n && d.push(n);
              });
              var u = "featured";
              l.forEach(function (e) {
                e.addEventListener("click", function () {
                  var t = s.querySelector(".c-dropdown_listElem.-selected"),
                    r = e.dataset.option || "",
                    a = e.innerHTML;
                  ((u = r),
                    (o.innerHTML = a),
                    null == t || t.classList.remove("-selected"),
                    e.classList.add("-selected"),
                    setTimeout(function () {
                      (p.hide(),
                        "az" == u
                          ? (d.sort(function (e, t) {
                              return e
                                .toLowerCase()
                                .localeCompare(t.toLowerCase());
                            }),
                            i.forEach(function (e) {
                              var t,
                                n =
                                  null === (t = e.querySelector(".t-text")) ||
                                  void 0 === t
                                    ? void 0
                                    : t.textContent;
                              e.style.order = n ? d.indexOf(n).toString() : "";
                            }))
                          : "za" == u
                            ? (d.sort(function (e, t) {
                                return t
                                  .toLowerCase()
                                  .localeCompare(e.toLowerCase());
                              }),
                              i.forEach(function (e) {
                                var t,
                                  n =
                                    null === (t = e.querySelector(".t-text")) ||
                                    void 0 === t
                                      ? void 0
                                      : t.textContent;
                                e.style.order = n
                                  ? d.indexOf(n).toString()
                                  : "";
                              }))
                            : "featured" == u &&
                              i.forEach(function (e) {
                                e.style.order = "";
                              }),
                        null == n ||
                          n.classList.remove("-animated", "-lazyDelay600"),
                        setTimeout(function () {
                          null == n || n.classList.add("-animated");
                        }, 100));
                    }, 100));
                });
              });
              var p = (0, r.default)(a, {
                appendTo: function () {
                  return t;
                },
                placement: "bottom-end",
                trigger: "click",
                interactive: !0,
                animation: "shift-away-subtle",
                duration: 100,
                allowHTML: !0,
                content: s,
                onShow: function () {
                  a.classList.add("-focus");
                },
                onHide: function () {
                  a.classList.remove("-focus");
                },
              });
              null == c ||
                c.forEach(function (e) {
                  e.addEventListener("click", function () {
                    p.hide();
                  });
                });
            }
          }
        };
      window.addEventListener("load", function () {
        return setTimeout(function () {
          (!(function () {
            var e,
              t,
              n,
              i,
              o = document.querySelector(".l-main.-projects"),
              s = document.querySelectorAll(".js-dropdown-filter"),
              l = document.querySelector(".c-projectsSec_row.-projects"),
              c =
                null == l
                  ? void 0
                  : l.querySelectorAll(".c-projectsSec_col.-item"),
              d =
                null == l
                  ? void 0
                  : l.querySelector(".c-projectsSec_col.-empty"),
              u =
                null == o
                  ? void 0
                  : o.querySelectorAll(".js-activeProjectsCounter"),
              p = null == l ? void 0 : l.querySelector(".js-clearAllFilters"),
              f = 0,
              h =
                ((e = ["industries", "products", "services"]),
                (t = new URLSearchParams(window.location.search)),
                (n = new URLSearchParams()),
                (i = new URLSearchParams()),
                t.forEach(function (t, r) {
                  e.includes(r) ? n.append(r, t) : i.append(r, t);
                }),
                { filterParams: n, gaParams: i }),
              m = h.filterParams,
              v = h.gaParams,
              g = [new Set(), new Set(), new Set()];
            if (o && s && c) {
              var y = document.querySelectorAll(".js-dropdown-filter-list");
              setTimeout(function () {
                y.forEach(function (e) {
                  e.classList.add("-active");
                });
              }, 200);
              var w = function () {
                  (null == l ||
                    l.classList.remove("-animated", "-lazyDelay600"),
                    null == d || d.classList.remove("-active"),
                    setTimeout(function () {
                      null == l || l.classList.add("-animated");
                    }, 100),
                    (f = 0),
                    c.forEach(function (e) {
                      e.classList.contains("-active") && (f += 1);
                    }),
                    null == u ||
                      u.forEach(function (e) {
                        e.innerHTML = f.toString();
                      }),
                    0 == f && (null == d || d.classList.add("-active")));
                },
                b = function () {
                  var e = [];
                  (c.forEach(function (e) {
                    e.classList.remove("-active", "-a0", "-a1", "-a2");
                  }),
                    c.forEach(function (t) {
                      for (
                        var n = t.dataset.categories,
                          i = function (i) {
                            if (g[i].size > 0) {
                              var r = "-a".concat(i);
                              (e.includes(r) || e.push(r),
                                g[i].forEach(function (e) {
                                  e &&
                                    (null == n
                                      ? void 0
                                      : n.includes(e.toString())) &&
                                    t.classList.add(r);
                                }));
                            }
                          },
                          r = 0;
                        r < 3;
                        r++
                      )
                        i(r);
                    }),
                    c.forEach(function (t) {
                      (1 == e.length &&
                        t.classList.contains(e[0]) &&
                        t.classList.add("-active"),
                        2 == e.length &&
                          t.classList.contains(e[0]) &&
                          t.classList.contains(e[1]) &&
                          t.classList.add("-active"),
                        3 == e.length &&
                          t.classList.contains(e[0]) &&
                          t.classList.contains(e[1]) &&
                          t.classList.contains(e[2]) &&
                          t.classList.add("-active"));
                    }),
                    w());
                },
                E = function () {
                  c.forEach(function (e) {
                    (e.classList.add("-active"), w());
                  });
                };
              if (
                (null == p ||
                  p.addEventListener("click", function () {
                    document
                      .querySelectorAll(".js-controlPill")
                      .forEach(function (e) {
                        e.click();
                      });
                  }),
                m.size > 0)
              ) {
                var S = function (e, t) {
                  (e.split(",").forEach(function (e) {
                    var n;
                    g[t].add(e);
                    var i = document.querySelector(
                      '[data-fgroup="'.concat(t, '"]'),
                    );
                    null ===
                      (n =
                        null == i
                          ? void 0
                          : i.querySelector("[data-option=".concat(e, "]"))) ||
                      void 0 === n ||
                      n.classList.add("-selected");
                  }),
                    s.forEach(function (e, t) {
                      var n = e.querySelectorAll(".js-controlPillLabel"),
                        i = e.querySelector(".js-dropdown-filter-control");
                      n.forEach(function (e) {
                        g[t].size > 0 &&
                          ((e.innerHTML = g[t].size.toString()),
                          null == i || i.classList.add("-active"));
                      });
                    }));
                };
                (m.get("industries") && S(m.get("industries") || "", 0),
                  m.get("products") && S(m.get("products") || "", 1),
                  m.get("services") && S(m.get("services") || "", 2),
                  b());
              }
              s.forEach(function (e) {
                var t = e.querySelector(".js-dropdown-filter-control"),
                  n = e.querySelectorAll(".js-controlPill"),
                  i = e.querySelectorAll(".js-controlPillLabel"),
                  s = e.querySelector(".js-dropdown-filter-list"),
                  l =
                    null == s
                      ? void 0
                      : s.querySelectorAll(".c-dropdown_listElem"),
                  c =
                    null == s
                      ? void 0
                      : s.querySelectorAll(".js-dropdown-close"),
                  d = parseInt(e.dataset.fgroup || "0");
                if (t && n && i && s && l) {
                  (n.forEach(function (e) {
                    e.addEventListener("click", function (e) {
                      (e.stopImmediatePropagation(),
                        g[d].clear(),
                        0 == g[0].size && 0 == g[1].size && 0 == g[2].size
                          ? E()
                          : b(),
                        i.forEach(function (e) {
                          e.innerHTML = "0";
                        }),
                        l.forEach(function (e) {
                          e.classList.remove("-selected");
                        }),
                        t.classList.remove("-active"),
                        a(g, v));
                    });
                  }),
                    l.forEach(function (e) {
                      e.addEventListener("click", function () {
                        var n = e.dataset.option || null;
                        n &&
                          (g[d].has(n)
                            ? (g[d].delete(n),
                              0 == g[0].size && 0 == g[1].size && 0 == g[2].size
                                ? E()
                                : b())
                            : (g[d].add(n), b()),
                          i.forEach(function (e) {
                            e.innerHTML = g[d].size.toString();
                          }),
                          e.classList.toggle("-selected"),
                          g[d].size
                            ? t.classList.add("-active")
                            : t.classList.remove("-active"),
                          u.setProps({ placement: "bottom-start" }),
                          a(g, v));
                      });
                    }));
                  var u = (0, r.default)(t, {
                    appendTo: function () {
                      return o;
                    },
                    placement: "bottom-start",
                    trigger: "click",
                    interactive: !0,
                    animation: "shift-away-subtle",
                    duration: 100,
                    allowHTML: !0,
                    content: s,
                    onShow: function () {
                      t.classList.add("-focus");
                    },
                    onHide: function () {
                      t.classList.remove("-focus");
                    },
                  });
                  null == c ||
                    c.forEach(function (e) {
                      e.addEventListener("click", function () {
                        u.hide();
                      });
                    });
                }
              });
            }
          })(),
            o());
        }, 0);
      });
    },
    27016: function (e, t, n) {
      "use strict";
      var i =
        (this && this.__importDefault) ||
        function (e) {
          return e && e.__esModule ? e : { default: e };
        };
      Object.defineProperty(t, "__esModule", { value: !0 });
      var r = i(n(53684)),
        a = n(89317),
        o = n(17533),
        s = n(40285);
      !(function () {
        var e,
          t,
          n = document.querySelectorAll(".c-modal2");
        if (0 != n.length) {
          var i,
            l = !0,
            c = document.documentElement,
            d = document.querySelectorAll(".js-modal2Trigger"),
            u = document.querySelectorAll(".js-modal2Close"),
            p = document.querySelectorAll(".c-modal2_content"),
            f = !1,
            h = "",
            m = new r.default();
          n.forEach(function (e) {
            setTimeout(function () {
              e.removeAttribute("style");
            }, 300);
          });
          var v = function (e, t) {
              var n, i, r, d;
              l = !1;
              var u = document.querySelector(".c-modal2.-".concat(e));
              if (u) {
                if (
                  ((null == c ? void 0 : c.classList.contains("-modal2Open"))
                    ? (null == c || c.classList.add("-twoModals"),
                      (h = location.hash))
                    : null == c || c.classList.add("-modal2Open"),
                  u.classList.add("-opened"),
                  "newsletter" == e)
                ) {
                  var g = document.querySelector(".f-newsletter"),
                    y = document.querySelector(".f-newsletterNext");
                  if (g && y) {
                    var w =
                      null ===
                        (n =
                          null == g
                            ? void 0
                            : g.querySelector('[type="email"]')) || void 0 === n
                        ? void 0
                        : n.value;
                    (null === (i = y.querySelector('[type="email"]')) ||
                      void 0 === i ||
                      i.setAttribute("value", w),
                      setTimeout(function () {
                        y.querySelectorAll("input")[0].focus();
                      }, 300));
                  }
                }
                if (t) {
                  if ("frequentlyAskedQuestions" == e) {
                    var b = m.get("questionId") || "",
                      E =
                        (null === (r = document.getElementById(b)) ||
                        void 0 === r
                          ? void 0
                          : r.offsetTop) || 0;
                    (u.scrollTo({ top: E - 30 }),
                      (location.hash = "frequently-asked-questions"));
                  }
                  if ("industry" == e || "segment" == e) {
                    var S = t.dataset.id,
                      x = t.dataset.slug;
                    (S &&
                      (p.forEach(function (e) {
                        e.classList.remove("-active");
                      }),
                      null === (d = document.getElementById(S)) ||
                        void 0 === d ||
                        d.classList.add("-active")),
                      x && (location.hash = x));
                  }
                  if ("miniCase" == e) {
                    var T = document.querySelector("#miniCase"),
                      L = t.dataset.id,
                      C = t.dataset.slug;
                    (c.classList.contains("-miniCaseLoaded") ||
                      fetch("/api/mini-case/".concat(L))
                        .then(function (e) {
                          return e.json();
                        })
                        .then(function (t) {
                          T && (T.innerHTML = t.content);
                          var n =
                              null == T
                                ? void 0
                                : T.querySelector(".c-miniCaseSec"),
                            i =
                              null == T
                                ? void 0
                                : T.querySelector(".js-modal2Trigger");
                          setTimeout(function () {
                            null == n || n.classList.add("-active");
                          }, 50);
                          var r = window.pageXOffset,
                            l = window.pageYOffset;
                          (C && (location.hash = C),
                            window.scrollTo(r, l),
                            (0, a.vimeoPlayer)(),
                            (0, o.ctaButtons)(),
                            (0, s.modalVimeo)(),
                            null == i ||
                              i.addEventListener("click", function () {
                                var t = window.pageXOffset,
                                  n = window.pageYOffset;
                                ((e = i.dataset.modal || ""),
                                  (f = !0),
                                  v(e, i),
                                  window.scrollTo(t, n));
                              }));
                        }),
                      c.classList.add("-miniCaseLoaded"));
                  }
                  if ("solution" == e) {
                    var M = document.querySelector("#solution"),
                      k = t.dataset.id,
                      _ = t.dataset.slug;
                    (c.classList.contains("-solutionLoaded") ||
                      fetch("/api/solutions/".concat(k))
                        .then(function (e) {
                          return e.json();
                        })
                        .then(function (t) {
                          M && (M.innerHTML = t.content);
                          var n =
                              null == M
                                ? void 0
                                : M.querySelector(".c-solutionSec"),
                            i =
                              null == M
                                ? void 0
                                : M.querySelector(".js-modal2Trigger");
                          setTimeout(function () {
                            null == n || n.classList.add("-active");
                          }, 50);
                          var r = window.pageXOffset,
                            l = window.pageYOffset;
                          (_ && (location.hash = _),
                            window.scrollTo(r, l),
                            (0, a.vimeoPlayer)(),
                            (0, o.ctaButtons)(),
                            (0, s.modalVimeo)(),
                            null == i ||
                              i.addEventListener("click", function () {
                                var t = window.pageXOffset,
                                  n = window.pageYOffset;
                                ((e = i.dataset.modal || ""),
                                  (f = !0),
                                  v(e, i),
                                  window.scrollTo(t, n));
                              }));
                        }),
                      c.classList.add("-solutionLoaded"));
                  }
                  if ("contactForms" == e) {
                    var A = t.dataset.slug;
                    A && (location.hash = A);
                  }
                }
              }
              setTimeout(function () {
                f = !1;
              }, 500);
            },
            g = function () {
              var e = document.querySelector(".c-modal2.-opened");
              if (e) {
                var t = window.pageXOffset,
                  n = window.pageYOffset;
                (null == c || c.classList.remove("-modal2Open"),
                  e.classList.remove("-opened"),
                  setTimeout(function () {
                    e.scrollTop = 0;
                  }, 300));
                var i,
                  r = e.classList.contains("-thanks");
                if (e.classList.contains("-miniCase"))
                  ((i = document.querySelector("#miniCase")) &&
                    (i.innerHTML = ""),
                    c.classList.remove("-miniCaseLoaded"));
                if (e.classList.contains("-solution"))
                  ((i = document.querySelector("#solution")) &&
                    (i.innerHTML = ""),
                    c.classList.remove("-solutionLoaded"));
                if (r && e.classList.contains("-contactForms"))
                  document
                    .querySelectorAll("input, textarea, select")
                    .forEach(function (e) {
                      e instanceof HTMLSelectElement
                        ? (e.selectedIndex = 0)
                        : e instanceof HTMLTextAreaElement
                          ? (e.value = "")
                          : "checkbox" === e.type || "radio" === e.type
                            ? (e.checked = !1)
                            : "hidden" !== e.type &&
                              "submit" !== e.type &&
                              "button" !== e.type &&
                              (e.value = "");
                      var t = e.closest(".f-group"),
                        n = null == t ? void 0 : t.querySelector(".f-error");
                      n &&
                        (null == t || t.classList.remove("-error"),
                        (n.textContent = ""));
                    });
                (r && e.classList.remove("-thanks"),
                  setTimeout(function () {
                    window.scrollTo(t, n);
                  }, 0));
              }
              c.classList.remove("-twoModals");
            },
            y = function () {
              var e = window.location.hash.substring(1),
                t = c,
                n = !0;
              (d.forEach(function (i) {
                n && i.dataset.slug == e && ((t = i), (n = !1));
              }),
                t != c &&
                  ((i = t.dataset.modal || ""),
                  setTimeout(
                    function () {
                      (c.classList.contains("-modal2Open") && g(), v(i, t));
                    },
                    l ? 1500 : 0,
                  )));
            },
            w = function () {
              var e,
                t,
                n = window.location;
              "pushState" in history
                ? history.pushState("", document.title, n.pathname + n.search)
                : ((e = document.body.scrollTop),
                  (t = document.body.scrollLeft),
                  (n.hash = ""),
                  (document.body.scrollTop = e),
                  (document.body.scrollLeft = t));
            };
          (u.forEach(function (e) {
            e.addEventListener("click", function () {
              (c.classList.contains("-twoModals") ? (location.hash = h) : w(),
                g());
            });
          }),
            d.forEach(function (e) {
              e.addEventListener("click", function (t) {
                t.preventDefault();
                var n = window.pageXOffset,
                  r = window.pageYOffset;
                ((i = e.dataset.modal || ""),
                  (f = !0),
                  "frequentlyAskedQuestions" == i &&
                    m.set("questionId", e.dataset.question || ""),
                  v(i, e),
                  window.scrollTo(n, r));
              });
            }),
            window.location.hash && y(),
            (window.onhashchange = function () {
              ((l = !1), window.location.hash ? 1 != f && y() : g());
            }),
            (window.onkeydown = function (e) {
              var t;
              if ("Escape" === e.key) {
                (c.classList.contains("-twoModals") ? (location.hash = h) : w(),
                  g());
                var n = document.querySelector("#iubenda-iframe");
                n &&
                  (null === (t = n.querySelector(".iub-btn-back")) ||
                    void 0 === t ||
                    t.click());
              }
            }));
          var b = new URLSearchParams(window.location.search),
            E = window.location.pathname;
          (b.get("contactModal") &&
            (v("contactForms"),
            null === (e = document.querySelector(".-contactForms")) ||
              void 0 === e ||
              e.classList.add("-thanks"),
            window.history.replaceState("", "", E)),
            b.get("newsletterModal") &&
              (v("newsletter"),
              null === (t = document.querySelector(".-newsletter")) ||
                void 0 === t ||
                t.classList.add("-thanks"),
              window.history.replaceState("", "", E)));
        }
      })();
    },
    28118: () => {
      "use strict";
      !(function () {
        var e = document.querySelector(".c-moreSec");
        if (e) {
          var t = e.querySelectorAll("[data-case]"),
            n = [];
          (t.forEach(function (e) {
            n.push(parseInt(e.dataset.case || "0"));
          }),
            (function (e) {
              for (var t, n, i = e.length; i > 0; )
                ((n = Math.floor(Math.random() * i)),
                  i--,
                  (t = [e[n], e[i]]),
                  (e[i] = t[0]),
                  (e[n] = t[1]));
              return e;
            })(n)
              .splice(0, 3)
              .forEach(function (t) {
                var n, i;
                (null ===
                  (n = e.querySelector('[data-case="'.concat(t, '"]'))) ||
                  void 0 === n ||
                  n.classList.add("-visible"),
                  null ===
                    (i = e.querySelector('[data-slide="'.concat(t, '"]'))) ||
                    void 0 === i ||
                    i.classList.add("-visible"));
              }));
          var i = document.createEvent("Event");
          (i.initEvent("resize", !1, !0), window.dispatchEvent(i));
        }
      })();
    },
    28930: () => {
      "use strict";
      var e;
      (e = document.querySelectorAll(".js-copyToClipboard")) &&
        e.forEach(function (e) {
          var t = e.dataset.to_clipboard;
          t &&
            e.addEventListener("click", function () {
              navigator.clipboard.writeText(t).then(function () {
                var t = e.querySelector(".c-tooltip");
                t &&
                  (t.classList.add("-visible"),
                  window.setTimeout(function () {
                    t.classList.remove("-visible");
                  }, 1500));
              });
            });
        });
    },
    29550: function (e, t, n) {
      "use strict";
      var i =
        (this && this.__importDefault) ||
        function (e) {
          return e && e.__esModule ? e : { default: e };
        };
      Object.defineProperty(t, "__esModule", { value: !0 });
      var r = i(n(14847)),
        a = n(14274);
      !(function () {
        var e = document.querySelector(".c-contentTable.-desktop");
        if (e) {
          var t,
            n = document.documentElement,
            i = document.querySelectorAll(".c-articleSec_row[id]"),
            r = e.querySelectorAll("a[href]");
          window.addEventListener("scroll", function () {
            var o,
              s,
              l = (window.pageYOffset || n.scrollTop) - (n.clientTop || 0);
            (i.forEach(function (e) {
              (0, a.getOffset)(e).top < l + 200 && (s = e.getAttribute("id"));
            }),
              s &&
                (r.forEach(function (e) {
                  e.classList.remove("-active");
                }),
                null === (o = e.querySelector('[href="#'.concat(s, '"]'))) ||
                  void 0 === o ||
                  o.classList.add("-active")),
              r.forEach(function (e) {
                e.addEventListener("click", function () {
                  (clearTimeout(t),
                    n.classList.add("-tableOfContentAnimating"),
                    (t = setTimeout(function () {
                      n.classList.remove("-tableOfContentAnimating");
                    }, 1100)));
                });
              }));
          });
        }
      })();
      !(function () {
        var e = document.querySelector(".c-contentTable.-mobile"),
          t = document.querySelector(".c-articleSec_row.-ckeditor");
        e &&
          t &&
          t.querySelector(".-lead") &&
          ((t.style.order = "0"),
          (e.style.order = "1"),
          e.classList.add("-second"));
      })();
      var o;
      (o = document.querySelectorAll(".c-moreArticles_swiper")) &&
        o.forEach(function (e) {
          (0, r.default)({
            container: e,
            options: {
              spaceBetween: 24,
              slidesPerView: "auto",
              pagination: { type: "bullets" },
              breakpoints: { 575: { slidesPerView: 2, allowTouchMove: !1 } },
            },
          });
        });
      !(function () {
        var e = document.querySelector(".c-articleSec");
        if (e) {
          var t = navigator.userAgent.indexOf("Chrome") > -1,
            n = navigator.userAgent.indexOf("Safari") > -1;
          if ((t && n && (n = !1), n))
            e.querySelectorAll(".-quote").forEach(function (e) {
              e.classList.add("-narrow");
            });
          var i = e.querySelector(".c-contentTable.c-collapse"),
            o = null == i ? void 0 : i.querySelectorAll("a");
          (null == o ||
            o.forEach(function (e) {
              e.addEventListener("click", function (e) {
                e.stopPropagation();
              });
            }),
            (0, a.isTabletRes)()
              ? (function (e) {
                  var t = document.querySelector(".c-heroSec_downloadInner");
                  if (t) {
                    var n = (0, a.getOffset)(t).top,
                      i = (0, a.getOffset)(e).top;
                    window.addEventListener("scroll", function () {
                      var r =
                          window.pageYOffset ||
                          document.documentElement.scrollTop,
                        a = document.querySelector(".l-header"),
                        o = (
                          null == a ? void 0 : a.classList.contains("-hidden")
                        )
                          ? 0
                          : 60;
                      r > n + o && r < e.clientHeight + i - t.clientHeight
                        ? t.classList.add("-fixed")
                        : t.classList.remove("-fixed");
                    });
                  }
                })(e)
              : (function () {
                  var e = document.querySelector(".c-downloadBelt"),
                    t = document.querySelector(".c-articleSec");
                  if (e && t) {
                    var n = (0, a.getOffset)(t).top;
                    window.addEventListener("scroll", function () {
                      var i =
                        window.pageYOffset ||
                        document.documentElement.scrollTop;
                      i > n + 200 && i < t.clientHeight + n - e.clientHeight
                        ? e.classList.add("-visible")
                        : e.classList.remove("-visible");
                    });
                  }
                })(),
            (function () {
              var e = document.querySelectorAll(".c-articleSec_imageSwiper");
              e &&
                e.forEach(function (e) {
                  (0, r.default)({
                    container: e,
                    options: { spaceBetween: 24, loop: !0 },
                  });
                });
            })());
        }
      })();
    },
    30603: (e, t, n) => {
      e.exports = n(10436);
    },
    31089: function (e, t, n) {
      "use strict";
      var i =
        (this && this.__importDefault) ||
        function (e) {
          return e && e.__esModule ? e : { default: e };
        };
      Object.defineProperty(t, "__esModule", { value: !0 });
      var r,
        a = i(n(17197));
      (0, n(14274).isTabletRes)() ||
        ((r = document.getElementsByClassName("js-parallax")).length &&
          new a.default(r, {
            scale: 1.2,
            orientation: "down",
            delay: 0.4,
            transition: "cubic-bezier(0.165, 0.84, 0.44, 1)",
          }));
    },
    31196: (e) => {
      !(function () {
        "use strict";
        e.exports = {
          polyfill: function () {
            var e = window,
              t = document;
            if (
              !("scrollBehavior" in t.documentElement.style) ||
              !0 === e.__forceSmoothScrollPolyfill__
            ) {
              var n,
                i = e.HTMLElement || e.Element,
                r = 468,
                a = {
                  scroll: e.scroll || e.scrollTo,
                  scrollBy: e.scrollBy,
                  elementScroll: i.prototype.scroll || l,
                  scrollIntoView: i.prototype.scrollIntoView,
                },
                o =
                  e.performance && e.performance.now
                    ? e.performance.now.bind(e.performance)
                    : Date.now,
                s =
                  ((n = e.navigator.userAgent),
                  new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(n)
                    ? 1
                    : 0);
              ((e.scroll = e.scrollTo =
                function () {
                  void 0 !== arguments[0] &&
                    (!0 !== c(arguments[0])
                      ? h.call(
                          e,
                          t.body,
                          void 0 !== arguments[0].left
                            ? ~~arguments[0].left
                            : e.scrollX || e.pageXOffset,
                          void 0 !== arguments[0].top
                            ? ~~arguments[0].top
                            : e.scrollY || e.pageYOffset,
                        )
                      : a.scroll.call(
                          e,
                          void 0 !== arguments[0].left
                            ? arguments[0].left
                            : "object" != typeof arguments[0]
                              ? arguments[0]
                              : e.scrollX || e.pageXOffset,
                          void 0 !== arguments[0].top
                            ? arguments[0].top
                            : void 0 !== arguments[1]
                              ? arguments[1]
                              : e.scrollY || e.pageYOffset,
                        ));
                }),
                (e.scrollBy = function () {
                  void 0 !== arguments[0] &&
                    (c(arguments[0])
                      ? a.scrollBy.call(
                          e,
                          void 0 !== arguments[0].left
                            ? arguments[0].left
                            : "object" != typeof arguments[0]
                              ? arguments[0]
                              : 0,
                          void 0 !== arguments[0].top
                            ? arguments[0].top
                            : void 0 !== arguments[1]
                              ? arguments[1]
                              : 0,
                        )
                      : h.call(
                          e,
                          t.body,
                          ~~arguments[0].left + (e.scrollX || e.pageXOffset),
                          ~~arguments[0].top + (e.scrollY || e.pageYOffset),
                        ));
                }),
                (i.prototype.scroll = i.prototype.scrollTo =
                  function () {
                    if (void 0 !== arguments[0])
                      if (!0 !== c(arguments[0])) {
                        var e = arguments[0].left,
                          t = arguments[0].top;
                        h.call(
                          this,
                          this,
                          void 0 === e ? this.scrollLeft : ~~e,
                          void 0 === t ? this.scrollTop : ~~t,
                        );
                      } else {
                        if (
                          "number" == typeof arguments[0] &&
                          void 0 === arguments[1]
                        )
                          throw new SyntaxError("Value could not be converted");
                        a.elementScroll.call(
                          this,
                          void 0 !== arguments[0].left
                            ? ~~arguments[0].left
                            : "object" != typeof arguments[0]
                              ? ~~arguments[0]
                              : this.scrollLeft,
                          void 0 !== arguments[0].top
                            ? ~~arguments[0].top
                            : void 0 !== arguments[1]
                              ? ~~arguments[1]
                              : this.scrollTop,
                        );
                      }
                  }),
                (i.prototype.scrollBy = function () {
                  void 0 !== arguments[0] &&
                    (!0 !== c(arguments[0])
                      ? this.scroll({
                          left: ~~arguments[0].left + this.scrollLeft,
                          top: ~~arguments[0].top + this.scrollTop,
                          behavior: arguments[0].behavior,
                        })
                      : a.elementScroll.call(
                          this,
                          void 0 !== arguments[0].left
                            ? ~~arguments[0].left + this.scrollLeft
                            : ~~arguments[0] + this.scrollLeft,
                          void 0 !== arguments[0].top
                            ? ~~arguments[0].top + this.scrollTop
                            : ~~arguments[1] + this.scrollTop,
                        ));
                }),
                (i.prototype.scrollIntoView = function () {
                  if (!0 !== c(arguments[0])) {
                    var n = (function (e) {
                        for (; e !== t.body && !1 === p(e); )
                          e = e.parentNode || e.host;
                        return e;
                      })(this),
                      i = n.getBoundingClientRect(),
                      r = this.getBoundingClientRect();
                    n !== t.body
                      ? (h.call(
                          this,
                          n,
                          n.scrollLeft + r.left - i.left,
                          n.scrollTop + r.top - i.top,
                        ),
                        "fixed" !== e.getComputedStyle(n).position &&
                          e.scrollBy({
                            left: i.left,
                            top: i.top,
                            behavior: "smooth",
                          }))
                      : e.scrollBy({
                          left: r.left,
                          top: r.top,
                          behavior: "smooth",
                        });
                  } else
                    a.scrollIntoView.call(
                      this,
                      void 0 === arguments[0] || arguments[0],
                    );
                }));
            }
            function l(e, t) {
              ((this.scrollLeft = e), (this.scrollTop = t));
            }
            function c(e) {
              if (
                null === e ||
                "object" != typeof e ||
                void 0 === e.behavior ||
                "auto" === e.behavior ||
                "instant" === e.behavior
              )
                return !0;
              if ("object" == typeof e && "smooth" === e.behavior) return !1;
              throw new TypeError(
                "behavior member of ScrollOptions " +
                  e.behavior +
                  " is not a valid value for enumeration ScrollBehavior.",
              );
            }
            function d(e, t) {
              return "Y" === t
                ? e.clientHeight + s < e.scrollHeight
                : "X" === t
                  ? e.clientWidth + s < e.scrollWidth
                  : void 0;
            }
            function u(t, n) {
              var i = e.getComputedStyle(t, null)["overflow" + n];
              return "auto" === i || "scroll" === i;
            }
            function p(e) {
              var t = d(e, "Y") && u(e, "Y"),
                n = d(e, "X") && u(e, "X");
              return t || n;
            }
            function f(t) {
              var n,
                i,
                a,
                s,
                l = (o() - t.startTime) / r;
              ((s = l = l > 1 ? 1 : l),
                (n = 0.5 * (1 - Math.cos(Math.PI * s))),
                (i = t.startX + (t.x - t.startX) * n),
                (a = t.startY + (t.y - t.startY) * n),
                t.method.call(t.scrollable, i, a),
                (i === t.x && a === t.y) ||
                  e.requestAnimationFrame(f.bind(e, t)));
            }
            function h(n, i, r) {
              var s,
                c,
                d,
                u,
                p = o();
              (n === t.body
                ? ((s = e),
                  (c = e.scrollX || e.pageXOffset),
                  (d = e.scrollY || e.pageYOffset),
                  (u = a.scroll))
                : ((s = n), (c = n.scrollLeft), (d = n.scrollTop), (u = l)),
                f({
                  scrollable: s,
                  method: u,
                  startTime: p,
                  startX: c,
                  startY: d,
                  x: i,
                  y: r,
                }));
            }
          },
        };
      })();
    },
    32936: function (e, t, n) {
      "use strict";
      var i =
        (this && this.__importDefault) ||
        function (e) {
          return e && e.__esModule ? e : { default: e };
        };
      Object.defineProperty(t, "__esModule", { value: !0 });
      var r = i(n(14847)),
        a = n(14274);
      !(function () {
        if (
          document.querySelector(".l-main.-service, .l-main.-lpSaudiArabia")
        ) {
          var e,
            t = document.documentElement,
            n = document.querySelector(".c-navBelt"),
            i = document.querySelector(".c-navBelt_swiper"),
            o = document.querySelector(".l-main_navWay"),
            s = null == o ? void 0 : o.querySelectorAll("section[id]"),
            l = null == n ? void 0 : n.querySelectorAll("a[href]");
          if (i)
            (document
              .querySelectorAll(".c-navBelt_swiper .swiper-slide")
              .forEach(function (e, t) {
                e.dataset.index = t.toString();
              }),
              (e = (0, r.default)({
                container: i,
                options: {
                  slidesPerView: "auto",
                  breakpoints: { 1191: { allowTouchMove: !1 } },
                },
              })));
          var c,
            d = document.documentElement,
            u = "",
            p = 0;
          (l &&
            (window.addEventListener("scroll", function () {
              var i;
              if (!t.classList.contains("-serviceBeltAnimating")) {
                var r =
                  window.pageYOffset || document.documentElement.scrollTop;
                c = (window.pageYOffset || d.scrollTop) - (d.clientTop || 0);
                var f = "",
                  h = 0;
                if (
                  (null == s ||
                    s.forEach(function (e) {
                      (0, a.getOffset)(e).top < c + 300 &&
                        (0, a.getOffset)(e).top > h &&
                        ((h = (0, a.getOffset)(e).top),
                        (f = e.getAttribute("id") || ""));
                    }),
                  u != f)
                ) {
                  l.forEach(function (e) {
                    var t;
                    f &&
                      (null === (t = e.getAttribute("href")) || void 0 === t
                        ? void 0
                        : t.substring(1)) == f &&
                      l.forEach(function (e) {
                        e.classList.remove("-active");
                      });
                  });
                  var m = document.querySelector(
                      'a:not(.c-btn)[href="#'.concat(f, '"]'),
                    ),
                    v =
                      null === (i = null == m ? void 0 : m.parentElement) ||
                      void 0 === i
                        ? void 0
                        : i.dataset.index;
                  (null == m || m.classList.add("-active"),
                    v && e.slideTo(Number(v)),
                    (u = f));
                }
                (r < p && o && r > (0, a.getOffset)(o).top
                  ? null == n || n.classList.add("-hidden")
                  : null == n || n.classList.remove("-hidden"),
                  t.classList.contains("is-collapsing") &&
                    (null == n || n.classList.add("-hidden"),
                    setTimeout(function () {
                      t.classList.remove("is-collapsing");
                    }, 700)),
                  (p = r <= 0 ? 0 : r));
              }
            }),
            l.forEach(function (n) {
              n.addEventListener("click", function () {
                (t.classList.add("-serviceBeltAnimating"),
                  setTimeout(function () {
                    t.classList.remove("-serviceBeltAnimating");
                    var i = n.parentElement;
                    i &&
                      (e.slideTo(Number(i.dataset.index)),
                      l.forEach(function (e) {
                        e.classList.remove("-active");
                      }),
                      n.classList.add("-active"));
                  }, 900));
              });
            })),
            (function () {
              var e = document.createEvent("Event");
              (e.initEvent("scroll", !1, !0), window.dispatchEvent(e));
            })());
        }
      })();
    },
    33495: function (e, t, n) {
      "use strict";
      var i =
        (this && this.__importDefault) ||
        function (e) {
          return e && e.__esModule ? e : { default: e };
        };
      Object.defineProperty(t, "__esModule", { value: !0 });
      var r,
        a = i(n(14847));
      (r = document.querySelector(".c-clutchSec_swiper")) &&
        (0, a.default)({
          container: r,
          options: { pagination: { type: "bullets" } },
        });
    },
    37092: function (e, t) {
      !(function (e) {
        "use strict";
        const t = {
            en: { less: "less than a minute read", default: "min read" },
            fr: {
              less: "moins d'une minute de lecture",
              default: "min de lecture",
            },
            es: {
              less: "menos de un minuto leyendo",
              default: "min de lectura",
            },
            cn: { less: "小于一分钟", default: "分钟" },
            ja: { less: "1分未満の読み取り", default: "最小読み取り" },
            de: {
              less: "weniger als eine Minute Lesezeit",
              default: "Min. Lesezeit",
            },
            "pt-br": {
              less: "menos de um minuto de leitura",
              default: "minutos de leitura",
            },
            tr: {
              less: "bir dakikadan az okuma süresi",
              default: "dakika okuma süresi",
            },
            ro: {
              less: "timp de citire mai puțin de un minut",
              default: "min. timp de lectură",
            },
            bn: {
              less: "এক মিনিটের কম সময়ে পড়ুন",
              default: "সর্বনিম্ন সময়ে পড়ুন",
            },
            sk: { less: "menej ako minúta čítania", default: "min čítania" },
            cs: { less: "méně než minuta čtení", default: "min čtení" },
          },
          n = [
            "en",
            "fr",
            "es",
            "cn",
            "ja",
            "de",
            "pt-br",
            "tr",
            "ro",
            "bn",
            "sk",
            "cs",
          ],
          i = (e) =>
            (
              e.match(
                /[\w|\d|\s|,|.|\u00C0-\u024F|\u4E00-\u9FA5|\u3041-\u309F]+/giu,
              ) ?? []
            ).flatMap((e) => e.match(/[\u4E00-\u9FA5]/gu) ?? e),
          r = (e) =>
            i(e).reduce(
              (e, t) =>
                e + (t.trim().length ? t.trim().split(/\s+/u).length : 0),
              0,
            ),
          a = (e) => e < 1 + Number.EPSILON,
          o = (e, n = "en") => t[n][e ? "less" : "default"],
          s = (e, t = 300, n = "en") => {
            const i = r(e),
              s = Math.round(i / t),
              l = a(s);
            return {
              minutes: s,
              words: i,
              text: `${l ? "" : `${s} `}${o(l, n)}`,
            };
          };
        ((e.readingTime = s),
          (e.supportedLanguages = n),
          Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }));
      })(t);
    },
    40285: function (e, t, n) {
      "use strict";
      var i =
        (this && this.__importDefault) ||
        function (e) {
          return e && e.__esModule ? e : { default: e };
        };
      (Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.modalVimeo = void 0));
      var r = i(n(72273)),
        a = i(n(64804)),
        o = n(14274);
      ((t.modalVimeo = function () {
        var e = document.documentElement,
          t = document.querySelector("#modalVimeo"),
          n = null == t ? void 0 : t.querySelector("#vimeoPlayer"),
          i = document.querySelectorAll(".js-vimeoModal");
        if (i && t && n) {
          var s,
            l = t.querySelectorAll(".js-modalVimeo-close"),
            c = function () {
              (s &&
                (s.pause(),
                setTimeout(function () {
                  s.destroy();
                }, 500)),
                null == e || e.classList.remove("-modalOpened"));
            };
          (i.forEach(function (e) {
            var t = Number(null == e ? void 0 : e.dataset.video) || 0,
              i = e.hasAttribute("controls"),
              l = e.hasAttribute("muted") || !1,
              c = e.hasAttribute("loop");
            null == e ||
              e.addEventListener("click", function () {
                (a.default.show("modalVimeo"),
                  (s = new r.default(n, {
                    id: t,
                    controls: i,
                    autopause: !1,
                    muted: l,
                    loop: c,
                  })),
                  l && !(0, o.isTabletRes)() && s.play());
              });
          }),
            l.forEach(function (e) {
              e.addEventListener("click", function (e) {
                (e.preventDefault(), a.default.close("modalVimeo"), c());
              });
            }),
            a.default.init({ onClose: c }));
        }
      }),
        (0, t.modalVimeo)());
    },
    40549: (e, t) => {
      "use strict";
      (Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.lazy = void 0));
      ((t.lazy = function () {
        var e = document.querySelectorAll(".js-lazy"),
          t = new IntersectionObserver(
            function (e) {
              e.forEach(function (e) {
                var t = e.target,
                  n = t.dataset.lazy_ratio
                    ? parseInt(t.dataset.lazy_ratio)
                    : 10,
                  i = e.intersectionRatio;
                t.classList.contains("-lazyIfVisible") &&
                  i < 0.1 &&
                  t.classList.forEach(function (e) {
                    e.indexOf("-lazyDelay") > -1 && t.classList.remove(e);
                  });
                var r = window.innerHeight,
                  a = t.clientHeight,
                  o = (n * r) / 100;
                i >= (o / a > 0.9 ? 0.9 : o / a) &&
                  t.classList.add("-animated");
              });
            },
            {
              rootMargin: "0px",
              threshold: [
                0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55,
                0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 1,
              ],
            },
          );
        e.forEach(function (e) {
          e && t && t.observe(e);
        });
      }),
        (0, t.lazy)());
    },
    40690: () => {
      "use strict";
      var e;
      (e = document.querySelector(".c-answerSec")) &&
        e
          .querySelectorAll('a[target="_blank"], a[target="_self"]')
          .forEach(function (e) {
            e.setAttribute("rel", "nofollow");
          });
    },
    50932: function (e, t, n) {
      "use strict";
      var i,
        r =
          (this && this.__createBinding) ||
          (Object.create
            ? function (e, t, n, i) {
                void 0 === i && (i = n);
                var r = Object.getOwnPropertyDescriptor(t, n);
                ((r &&
                  !("get" in r
                    ? !t.__esModule
                    : r.writable || r.configurable)) ||
                  (r = {
                    enumerable: !0,
                    get: function () {
                      return t[n];
                    },
                  }),
                  Object.defineProperty(e, i, r));
              }
            : function (e, t, n, i) {
                (void 0 === i && (i = n), (e[i] = t[n]));
              }),
        a =
          (this && this.__setModuleDefault) ||
          (Object.create
            ? function (e, t) {
                Object.defineProperty(e, "default", {
                  enumerable: !0,
                  value: t,
                });
              }
            : function (e, t) {
                e.default = t;
              }),
        o =
          (this && this.__importStar) ||
          ((i = function (e) {
            return (
              (i =
                Object.getOwnPropertyNames ||
                function (e) {
                  var t = [];
                  for (var n in e)
                    Object.prototype.hasOwnProperty.call(e, n) &&
                      (t[t.length] = n);
                  return t;
                }),
              i(e)
            );
          }),
          function (e) {
            if (e && e.__esModule) return e;
            var t = {};
            if (null != e)
              for (var n = i(e), o = 0; o < n.length; o++)
                "default" !== n[o] && r(t, e, n[o]);
            return (a(t, e), t);
          });
      Object.defineProperty(t, "__esModule", { value: !0 });
      var s = n(14274),
        l = o(n(79244));
      n(94280);
      var c, d;
      (0, s.isTabletRes)() ||
        ((c = document.querySelectorAll(".js-cursor")),
        (d = document.documentElement),
        c.forEach(function (e) {
          var t = e.dataset.cursor_size || "122";
          ((0, l.default)(e, {
            content: function (e) {
              var t = e.getAttribute("data-cursor_message") || "",
                n = e.getAttribute("data-cursor_classes");
              return '<div class="c-cursor -cWhite t-text -f14 -uppercase '
                .concat(n, '"><p>')
                .concat(t, "</p></div>");
            },
            animation: "scale",
            duration: 200,
            followCursor: !0,
            plugins: [l.followCursor],
            allowHTML: !0,
            hideOnClick: !1,
            offset: [0, parseInt(t) / -2],
          }),
            (onclick = function () {
              (d.classList.contains("-industryOpen") ||
                d.classList.contains("-contactFormOpen")) &&
                (0, l.hideAll)();
            }));
        }));
    },
    51236: (e, t, n) => {
      "use strict";
      (n.r(t), n.d(t, { Swiper: () => z, default: () => z }));
      var i = n(12375),
        r = n(17044);
      let a, o, s;
      function l() {
        return (
          a ||
            (a = (function () {
              const e = (0, i.a)(),
                t = (0, i.g)();
              return {
                smoothScroll:
                  t.documentElement &&
                  t.documentElement.style &&
                  "scrollBehavior" in t.documentElement.style,
                touch: !!(
                  "ontouchstart" in e ||
                  (e.DocumentTouch && t instanceof e.DocumentTouch)
                ),
              };
            })()),
          a
        );
      }
      function c(e) {
        return (
          void 0 === e && (e = {}),
          o ||
            (o = (function (e) {
              let { userAgent: t } = void 0 === e ? {} : e;
              const n = l(),
                r = (0, i.a)(),
                a = r.navigator.platform,
                o = t || r.navigator.userAgent,
                s = { ios: !1, android: !1 },
                c = r.screen.width,
                d = r.screen.height,
                u = o.match(/(Android);?[\s\/]+([\d.]+)?/);
              let p = o.match(/(iPad).*OS\s([\d_]+)/);
              const f = o.match(/(iPod)(.*OS\s([\d_]+))?/),
                h = !p && o.match(/(iPhone\sOS|iOS)\s([\d_]+)/),
                m = "Win32" === a;
              let v = "MacIntel" === a;
              return (
                !p &&
                  v &&
                  n.touch &&
                  [
                    "1024x1366",
                    "1366x1024",
                    "834x1194",
                    "1194x834",
                    "834x1112",
                    "1112x834",
                    "768x1024",
                    "1024x768",
                    "820x1180",
                    "1180x820",
                    "810x1080",
                    "1080x810",
                  ].indexOf(`${c}x${d}`) >= 0 &&
                  ((p = o.match(/(Version)\/([\d.]+)/)),
                  p || (p = [0, 1, "13_0_0"]),
                  (v = !1)),
                u && !m && ((s.os = "android"), (s.android = !0)),
                (p || h || f) && ((s.os = "ios"), (s.ios = !0)),
                s
              );
            })(e)),
          o
        );
      }
      function d() {
        return (
          s ||
            (s = (function () {
              const e = (0, i.a)(),
                t = c();
              let n = !1;
              function r() {
                const t = e.navigator.userAgent.toLowerCase();
                return (
                  t.indexOf("safari") >= 0 &&
                  t.indexOf("chrome") < 0 &&
                  t.indexOf("android") < 0
                );
              }
              if (r()) {
                const t = String(e.navigator.userAgent);
                if (t.includes("Version/")) {
                  const [e, i] = t
                    .split("Version/")[1]
                    .split(" ")[0]
                    .split(".")
                    .map((e) => Number(e));
                  n = e < 16 || (16 === e && i < 2);
                }
              }
              const a = /(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(
                  e.navigator.userAgent,
                ),
                o = r();
              return {
                isSafari: n || o,
                needPerspectiveFix: n,
                need3dFix: o || (a && t.ios),
                isWebView: a,
              };
            })()),
          s
        );
      }
      var u = {
        on(e, t, n) {
          const i = this;
          if (!i.eventsListeners || i.destroyed) return i;
          if ("function" != typeof t) return i;
          const r = n ? "unshift" : "push";
          return (
            e.split(" ").forEach((e) => {
              (i.eventsListeners[e] || (i.eventsListeners[e] = []),
                i.eventsListeners[e][r](t));
            }),
            i
          );
        },
        once(e, t, n) {
          const i = this;
          if (!i.eventsListeners || i.destroyed) return i;
          if ("function" != typeof t) return i;
          function r() {
            (i.off(e, r), r.__emitterProxy && delete r.__emitterProxy);
            for (var n = arguments.length, a = new Array(n), o = 0; o < n; o++)
              a[o] = arguments[o];
            t.apply(i, a);
          }
          return ((r.__emitterProxy = t), i.on(e, r, n));
        },
        onAny(e, t) {
          const n = this;
          if (!n.eventsListeners || n.destroyed) return n;
          if ("function" != typeof e) return n;
          const i = t ? "unshift" : "push";
          return (
            n.eventsAnyListeners.indexOf(e) < 0 && n.eventsAnyListeners[i](e),
            n
          );
        },
        offAny(e) {
          const t = this;
          if (!t.eventsListeners || t.destroyed) return t;
          if (!t.eventsAnyListeners) return t;
          const n = t.eventsAnyListeners.indexOf(e);
          return (n >= 0 && t.eventsAnyListeners.splice(n, 1), t);
        },
        off(e, t) {
          const n = this;
          return !n.eventsListeners || n.destroyed
            ? n
            : n.eventsListeners
              ? (e.split(" ").forEach((e) => {
                  void 0 === t
                    ? (n.eventsListeners[e] = [])
                    : n.eventsListeners[e] &&
                      n.eventsListeners[e].forEach((i, r) => {
                        (i === t ||
                          (i.__emitterProxy && i.__emitterProxy === t)) &&
                          n.eventsListeners[e].splice(r, 1);
                      });
                }),
                n)
              : n;
        },
        emit() {
          const e = this;
          if (!e.eventsListeners || e.destroyed) return e;
          if (!e.eventsListeners) return e;
          let t, n, i;
          for (var r = arguments.length, a = new Array(r), o = 0; o < r; o++)
            a[o] = arguments[o];
          ("string" == typeof a[0] || Array.isArray(a[0])
            ? ((t = a[0]), (n = a.slice(1, a.length)), (i = e))
            : ((t = a[0].events), (n = a[0].data), (i = a[0].context || e)),
            n.unshift(i));
          return (
            (Array.isArray(t) ? t : t.split(" ")).forEach((t) => {
              (e.eventsAnyListeners &&
                e.eventsAnyListeners.length &&
                e.eventsAnyListeners.forEach((e) => {
                  e.apply(i, [t, ...n]);
                }),
                e.eventsListeners &&
                  e.eventsListeners[t] &&
                  e.eventsListeners[t].forEach((e) => {
                    e.apply(i, n);
                  }));
            }),
            e
          );
        },
      };
      const p = (e, t, n) => {
        t && !e.classList.contains(n)
          ? e.classList.add(n)
          : !t && e.classList.contains(n) && e.classList.remove(n);
      };
      const f = (e, t, n) => {
        t && !e.classList.contains(n)
          ? e.classList.add(n)
          : !t && e.classList.contains(n) && e.classList.remove(n);
      };
      const h = (e, t) => {
          if (!e || e.destroyed || !e.params) return;
          const n = t.closest(
            e.isElement ? "swiper-slide" : `.${e.params.slideClass}`,
          );
          if (n) {
            let t = n.querySelector(`.${e.params.lazyPreloaderClass}`);
            (!t &&
              e.isElement &&
              (n.shadowRoot
                ? (t = n.shadowRoot.querySelector(
                    `.${e.params.lazyPreloaderClass}`,
                  ))
                : requestAnimationFrame(() => {
                    n.shadowRoot &&
                      ((t = n.shadowRoot.querySelector(
                        `.${e.params.lazyPreloaderClass}`,
                      )),
                      t && t.remove());
                  })),
              t && t.remove());
          }
        },
        m = (e, t) => {
          if (!e.slides[t]) return;
          const n = e.slides[t].querySelector('[loading="lazy"]');
          n && n.removeAttribute("loading");
        },
        v = (e) => {
          if (!e || e.destroyed || !e.params) return;
          let t = e.params.lazyPreloadPrevNext;
          const n = e.slides.length;
          if (!n || !t || t < 0) return;
          t = Math.min(t, n);
          const i =
              "auto" === e.params.slidesPerView
                ? e.slidesPerViewDynamic()
                : Math.ceil(e.params.slidesPerView),
            r = e.activeIndex;
          if (e.params.grid && e.params.grid.rows > 1) {
            const n = r,
              a = [n - t];
            return (
              a.push(...Array.from({ length: t }).map((e, t) => n + i + t)),
              void e.slides.forEach((t, n) => {
                a.includes(t.column) && m(e, n);
              })
            );
          }
          const a = r + i - 1;
          if (e.params.rewind || e.params.loop)
            for (let i = r - t; i <= a + t; i += 1) {
              const t = ((i % n) + n) % n;
              (t < r || t > a) && m(e, t);
            }
          else
            for (
              let i = Math.max(r - t, 0);
              i <= Math.min(a + t, n - 1);
              i += 1
            )
              i !== r && (i > a || i < r) && m(e, i);
        };
      var g = {
        updateSize: function () {
          const e = this;
          let t, n;
          const i = e.el;
          ((t =
            void 0 !== e.params.width && null !== e.params.width
              ? e.params.width
              : i.clientWidth),
            (n =
              void 0 !== e.params.height && null !== e.params.height
                ? e.params.height
                : i.clientHeight),
            (0 === t && e.isHorizontal()) ||
              (0 === n && e.isVertical()) ||
              ((t =
                t -
                parseInt((0, r.o)(i, "padding-left") || 0, 10) -
                parseInt((0, r.o)(i, "padding-right") || 0, 10)),
              (n =
                n -
                parseInt((0, r.o)(i, "padding-top") || 0, 10) -
                parseInt((0, r.o)(i, "padding-bottom") || 0, 10)),
              Number.isNaN(t) && (t = 0),
              Number.isNaN(n) && (n = 0),
              Object.assign(e, {
                width: t,
                height: n,
                size: e.isHorizontal() ? t : n,
              })));
        },
        updateSlides: function () {
          const e = this;
          function t(t, n) {
            return parseFloat(t.getPropertyValue(e.getDirectionLabel(n)) || 0);
          }
          const n = e.params,
            {
              wrapperEl: i,
              slidesEl: a,
              size: o,
              rtlTranslate: s,
              wrongRTL: l,
            } = e,
            c = e.virtual && n.virtual.enabled,
            d = c ? e.virtual.slides.length : e.slides.length,
            u = (0, r.e)(a, `.${e.params.slideClass}, swiper-slide`),
            p = c ? e.virtual.slides.length : u.length;
          let f = [];
          const h = [],
            m = [];
          let v = n.slidesOffsetBefore;
          "function" == typeof v && (v = n.slidesOffsetBefore.call(e));
          let g = n.slidesOffsetAfter;
          "function" == typeof g && (g = n.slidesOffsetAfter.call(e));
          const y = e.snapGrid.length,
            w = e.slidesGrid.length;
          let b = n.spaceBetween,
            E = -v,
            S = 0,
            x = 0;
          if (void 0 === o) return;
          ("string" == typeof b && b.indexOf("%") >= 0
            ? (b = (parseFloat(b.replace("%", "")) / 100) * o)
            : "string" == typeof b && (b = parseFloat(b)),
            (e.virtualSize = -b),
            u.forEach((e) => {
              (s ? (e.style.marginLeft = "") : (e.style.marginRight = ""),
                (e.style.marginBottom = ""),
                (e.style.marginTop = ""));
            }),
            n.centeredSlides &&
              n.cssMode &&
              ((0, r.s)(i, "--swiper-centered-offset-before", ""),
              (0, r.s)(i, "--swiper-centered-offset-after", "")));
          const T = n.grid && n.grid.rows > 1 && e.grid;
          let L;
          T ? e.grid.initSlides(u) : e.grid && e.grid.unsetSlides();
          const C =
            "auto" === n.slidesPerView &&
            n.breakpoints &&
            Object.keys(n.breakpoints).filter(
              (e) => void 0 !== n.breakpoints[e].slidesPerView,
            ).length > 0;
          for (let i = 0; i < p; i += 1) {
            let a;
            if (
              ((L = 0),
              u[i] && (a = u[i]),
              T && e.grid.updateSlide(i, a, u),
              !u[i] || "none" !== (0, r.o)(a, "display"))
            ) {
              if ("auto" === n.slidesPerView) {
                C && (u[i].style[e.getDirectionLabel("width")] = "");
                const o = getComputedStyle(a),
                  s = a.style.transform,
                  l = a.style.webkitTransform;
                if (
                  (s && (a.style.transform = "none"),
                  l && (a.style.webkitTransform = "none"),
                  n.roundLengths)
                )
                  L = e.isHorizontal()
                    ? (0, r.f)(a, "width", !0)
                    : (0, r.f)(a, "height", !0);
                else {
                  const e = t(o, "width"),
                    n = t(o, "padding-left"),
                    i = t(o, "padding-right"),
                    r = t(o, "margin-left"),
                    s = t(o, "margin-right"),
                    l = o.getPropertyValue("box-sizing");
                  if (l && "border-box" === l) L = e + r + s;
                  else {
                    const { clientWidth: t, offsetWidth: o } = a;
                    L = e + n + i + r + s + (o - t);
                  }
                }
                (s && (a.style.transform = s),
                  l && (a.style.webkitTransform = l),
                  n.roundLengths && (L = Math.floor(L)));
              } else
                ((L = (o - (n.slidesPerView - 1) * b) / n.slidesPerView),
                  n.roundLengths && (L = Math.floor(L)),
                  u[i] &&
                    (u[i].style[e.getDirectionLabel("width")] = `${L}px`));
              (u[i] && (u[i].swiperSlideSize = L),
                m.push(L),
                n.centeredSlides
                  ? ((E = E + L / 2 + S / 2 + b),
                    0 === S && 0 !== i && (E = E - o / 2 - b),
                    0 === i && (E = E - o / 2 - b),
                    Math.abs(E) < 0.001 && (E = 0),
                    n.roundLengths && (E = Math.floor(E)),
                    x % n.slidesPerGroup == 0 && f.push(E),
                    h.push(E))
                  : (n.roundLengths && (E = Math.floor(E)),
                    (x - Math.min(e.params.slidesPerGroupSkip, x)) %
                      e.params.slidesPerGroup ==
                      0 && f.push(E),
                    h.push(E),
                    (E = E + L + b)),
                (e.virtualSize += L + b),
                (S = L),
                (x += 1));
            }
          }
          if (
            ((e.virtualSize = Math.max(e.virtualSize, o) + g),
            s &&
              l &&
              ("slide" === n.effect || "coverflow" === n.effect) &&
              (i.style.width = `${e.virtualSize + b}px`),
            n.setWrapperSize &&
              (i.style[e.getDirectionLabel("width")] =
                `${e.virtualSize + b}px`),
            T && e.grid.updateWrapperSize(L, f),
            !n.centeredSlides)
          ) {
            const t = [];
            for (let i = 0; i < f.length; i += 1) {
              let r = f[i];
              (n.roundLengths && (r = Math.floor(r)),
                f[i] <= e.virtualSize - o && t.push(r));
            }
            ((f = t),
              Math.floor(e.virtualSize - o) - Math.floor(f[f.length - 1]) > 1 &&
                f.push(e.virtualSize - o));
          }
          if (c && n.loop) {
            const t = m[0] + b;
            if (n.slidesPerGroup > 1) {
              const i = Math.ceil(
                  (e.virtual.slidesBefore + e.virtual.slidesAfter) /
                    n.slidesPerGroup,
                ),
                r = t * n.slidesPerGroup;
              for (let e = 0; e < i; e += 1) f.push(f[f.length - 1] + r);
            }
            for (
              let i = 0;
              i < e.virtual.slidesBefore + e.virtual.slidesAfter;
              i += 1
            )
              (1 === n.slidesPerGroup && f.push(f[f.length - 1] + t),
                h.push(h[h.length - 1] + t),
                (e.virtualSize += t));
          }
          if ((0 === f.length && (f = [0]), 0 !== b)) {
            const t =
              e.isHorizontal() && s
                ? "marginLeft"
                : e.getDirectionLabel("marginRight");
            u.filter(
              (e, t) => !(n.cssMode && !n.loop) || t !== u.length - 1,
            ).forEach((e) => {
              e.style[t] = `${b}px`;
            });
          }
          if (n.centeredSlides && n.centeredSlidesBounds) {
            let e = 0;
            (m.forEach((t) => {
              e += t + (b || 0);
            }),
              (e -= b));
            const t = e - o;
            f = f.map((e) => (e <= 0 ? -v : e > t ? t + g : e));
          }
          if (n.centerInsufficientSlides) {
            let e = 0;
            (m.forEach((t) => {
              e += t + (b || 0);
            }),
              (e -= b));
            const t = (n.slidesOffsetBefore || 0) + (n.slidesOffsetAfter || 0);
            if (e + t < o) {
              const n = (o - e - t) / 2;
              (f.forEach((e, t) => {
                f[t] = e - n;
              }),
                h.forEach((e, t) => {
                  h[t] = e + n;
                }));
            }
          }
          if (
            (Object.assign(e, {
              slides: u,
              snapGrid: f,
              slidesGrid: h,
              slidesSizesGrid: m,
            }),
            n.centeredSlides && n.cssMode && !n.centeredSlidesBounds)
          ) {
            ((0, r.s)(i, "--swiper-centered-offset-before", -f[0] + "px"),
              (0, r.s)(
                i,
                "--swiper-centered-offset-after",
                e.size / 2 - m[m.length - 1] / 2 + "px",
              ));
            const t = -e.snapGrid[0],
              n = -e.slidesGrid[0];
            ((e.snapGrid = e.snapGrid.map((e) => e + t)),
              (e.slidesGrid = e.slidesGrid.map((e) => e + n)));
          }
          if (
            (p !== d && e.emit("slidesLengthChange"),
            f.length !== y &&
              (e.params.watchOverflow && e.checkOverflow(),
              e.emit("snapGridLengthChange")),
            h.length !== w && e.emit("slidesGridLengthChange"),
            n.watchSlidesProgress && e.updateSlidesOffset(),
            e.emit("slidesUpdated"),
            !(c || n.cssMode || ("slide" !== n.effect && "fade" !== n.effect)))
          ) {
            const t = `${n.containerModifierClass}backface-hidden`,
              i = e.el.classList.contains(t);
            p <= n.maxBackfaceHiddenSlides
              ? i || e.el.classList.add(t)
              : i && e.el.classList.remove(t);
          }
        },
        updateAutoHeight: function (e) {
          const t = this,
            n = [],
            i = t.virtual && t.params.virtual.enabled;
          let r,
            a = 0;
          "number" == typeof e
            ? t.setTransition(e)
            : !0 === e && t.setTransition(t.params.speed);
          const o = (e) =>
            i ? t.slides[t.getSlideIndexByData(e)] : t.slides[e];
          if ("auto" !== t.params.slidesPerView && t.params.slidesPerView > 1)
            if (t.params.centeredSlides)
              (t.visibleSlides || []).forEach((e) => {
                n.push(e);
              });
            else
              for (r = 0; r < Math.ceil(t.params.slidesPerView); r += 1) {
                const e = t.activeIndex + r;
                if (e > t.slides.length && !i) break;
                n.push(o(e));
              }
          else n.push(o(t.activeIndex));
          for (r = 0; r < n.length; r += 1)
            if (void 0 !== n[r]) {
              const e = n[r].offsetHeight;
              a = e > a ? e : a;
            }
          (a || 0 === a) && (t.wrapperEl.style.height = `${a}px`);
        },
        updateSlidesOffset: function () {
          const e = this,
            t = e.slides,
            n = e.isElement
              ? e.isHorizontal()
                ? e.wrapperEl.offsetLeft
                : e.wrapperEl.offsetTop
              : 0;
          for (let i = 0; i < t.length; i += 1)
            t[i].swiperSlideOffset =
              (e.isHorizontal() ? t[i].offsetLeft : t[i].offsetTop) -
              n -
              e.cssOverflowAdjustment();
        },
        updateSlidesProgress: function (e) {
          void 0 === e && (e = (this && this.translate) || 0);
          const t = this,
            n = t.params,
            { slides: i, rtlTranslate: r, snapGrid: a } = t;
          if (0 === i.length) return;
          void 0 === i[0].swiperSlideOffset && t.updateSlidesOffset();
          let o = -e;
          (r && (o = e), (t.visibleSlidesIndexes = []), (t.visibleSlides = []));
          let s = n.spaceBetween;
          "string" == typeof s && s.indexOf("%") >= 0
            ? (s = (parseFloat(s.replace("%", "")) / 100) * t.size)
            : "string" == typeof s && (s = parseFloat(s));
          for (let e = 0; e < i.length; e += 1) {
            const l = i[e];
            let c = l.swiperSlideOffset;
            n.cssMode && n.centeredSlides && (c -= i[0].swiperSlideOffset);
            const d =
                (o + (n.centeredSlides ? t.minTranslate() : 0) - c) /
                (l.swiperSlideSize + s),
              u =
                (o - a[0] + (n.centeredSlides ? t.minTranslate() : 0) - c) /
                (l.swiperSlideSize + s),
              f = -(o - c),
              h = f + t.slidesSizesGrid[e],
              m = f >= 0 && f <= t.size - t.slidesSizesGrid[e],
              v =
                (f >= 0 && f < t.size - 1) ||
                (h > 1 && h <= t.size) ||
                (f <= 0 && h >= t.size);
            (v && (t.visibleSlides.push(l), t.visibleSlidesIndexes.push(e)),
              p(l, v, n.slideVisibleClass),
              p(l, m, n.slideFullyVisibleClass),
              (l.progress = r ? -d : d),
              (l.originalProgress = r ? -u : u));
          }
        },
        updateProgress: function (e) {
          const t = this;
          if (void 0 === e) {
            const n = t.rtlTranslate ? -1 : 1;
            e = (t && t.translate && t.translate * n) || 0;
          }
          const n = t.params,
            i = t.maxTranslate() - t.minTranslate();
          let { progress: r, isBeginning: a, isEnd: o, progressLoop: s } = t;
          const l = a,
            c = o;
          if (0 === i) ((r = 0), (a = !0), (o = !0));
          else {
            r = (e - t.minTranslate()) / i;
            const n = Math.abs(e - t.minTranslate()) < 1,
              s = Math.abs(e - t.maxTranslate()) < 1;
            ((a = n || r <= 0), (o = s || r >= 1), n && (r = 0), s && (r = 1));
          }
          if (n.loop) {
            const n = t.getSlideIndexByData(0),
              i = t.getSlideIndexByData(t.slides.length - 1),
              r = t.slidesGrid[n],
              a = t.slidesGrid[i],
              o = t.slidesGrid[t.slidesGrid.length - 1],
              l = Math.abs(e);
            ((s = l >= r ? (l - r) / o : (l + o - a) / o), s > 1 && (s -= 1));
          }
          (Object.assign(t, {
            progress: r,
            progressLoop: s,
            isBeginning: a,
            isEnd: o,
          }),
            (n.watchSlidesProgress || (n.centeredSlides && n.autoHeight)) &&
              t.updateSlidesProgress(e),
            a && !l && t.emit("reachBeginning toEdge"),
            o && !c && t.emit("reachEnd toEdge"),
            ((l && !a) || (c && !o)) && t.emit("fromEdge"),
            t.emit("progress", r));
        },
        updateSlidesClasses: function () {
          const e = this,
            { slides: t, params: n, slidesEl: i, activeIndex: a } = e,
            o = e.virtual && n.virtual.enabled,
            s = e.grid && n.grid && n.grid.rows > 1,
            l = (e) => (0, r.e)(i, `.${n.slideClass}${e}, swiper-slide${e}`)[0];
          let c, d, u;
          if (o)
            if (n.loop) {
              let t = a - e.virtual.slidesBefore;
              (t < 0 && (t = e.virtual.slides.length + t),
                t >= e.virtual.slides.length && (t -= e.virtual.slides.length),
                (c = l(`[data-swiper-slide-index="${t}"]`)));
            } else c = l(`[data-swiper-slide-index="${a}"]`);
          else
            s
              ? ((c = t.filter((e) => e.column === a)[0]),
                (u = t.filter((e) => e.column === a + 1)[0]),
                (d = t.filter((e) => e.column === a - 1)[0]))
              : (c = t[a]);
          (c &&
            (s ||
              ((u = (0, r.p)(c, `.${n.slideClass}, swiper-slide`)[0]),
              n.loop && !u && (u = t[0]),
              (d = (0, r.q)(c, `.${n.slideClass}, swiper-slide`)[0]),
              n.loop && 0 === !d && (d = t[t.length - 1]))),
            t.forEach((e) => {
              (f(e, e === c, n.slideActiveClass),
                f(e, e === u, n.slideNextClass),
                f(e, e === d, n.slidePrevClass));
            }),
            e.emitSlidesClasses());
        },
        updateActiveIndex: function (e) {
          const t = this,
            n = t.rtlTranslate ? t.translate : -t.translate,
            {
              snapGrid: i,
              params: r,
              activeIndex: a,
              realIndex: o,
              snapIndex: s,
            } = t;
          let l,
            c = e;
          const d = (e) => {
            let n = e - t.virtual.slidesBefore;
            return (
              n < 0 && (n = t.virtual.slides.length + n),
              n >= t.virtual.slides.length && (n -= t.virtual.slides.length),
              n
            );
          };
          if (
            (void 0 === c &&
              (c = (function (e) {
                const { slidesGrid: t, params: n } = e,
                  i = e.rtlTranslate ? e.translate : -e.translate;
                let r;
                for (let e = 0; e < t.length; e += 1)
                  void 0 !== t[e + 1]
                    ? i >= t[e] && i < t[e + 1] - (t[e + 1] - t[e]) / 2
                      ? (r = e)
                      : i >= t[e] && i < t[e + 1] && (r = e + 1)
                    : i >= t[e] && (r = e);
                return (
                  n.normalizeSlideIndex && (r < 0 || void 0 === r) && (r = 0),
                  r
                );
              })(t)),
            i.indexOf(n) >= 0)
          )
            l = i.indexOf(n);
          else {
            const e = Math.min(r.slidesPerGroupSkip, c);
            l = e + Math.floor((c - e) / r.slidesPerGroup);
          }
          if ((l >= i.length && (l = i.length - 1), c === a && !t.params.loop))
            return void (
              l !== s && ((t.snapIndex = l), t.emit("snapIndexChange"))
            );
          if (c === a && t.params.loop && t.virtual && t.params.virtual.enabled)
            return void (t.realIndex = d(c));
          const u = t.grid && r.grid && r.grid.rows > 1;
          let p;
          if (t.virtual && r.virtual.enabled && r.loop) p = d(c);
          else if (u) {
            const e = t.slides.filter((e) => e.column === c)[0];
            let n = parseInt(e.getAttribute("data-swiper-slide-index"), 10);
            (Number.isNaN(n) && (n = Math.max(t.slides.indexOf(e), 0)),
              (p = Math.floor(n / r.grid.rows)));
          } else if (t.slides[c]) {
            const e = t.slides[c].getAttribute("data-swiper-slide-index");
            p = e ? parseInt(e, 10) : c;
          } else p = c;
          (Object.assign(t, {
            previousSnapIndex: s,
            snapIndex: l,
            previousRealIndex: o,
            realIndex: p,
            previousIndex: a,
            activeIndex: c,
          }),
            t.initialized && v(t),
            t.emit("activeIndexChange"),
            t.emit("snapIndexChange"),
            (t.initialized || t.params.runCallbacksOnInit) &&
              (o !== p && t.emit("realIndexChange"), t.emit("slideChange")));
        },
        updateClickedSlide: function (e, t) {
          const n = this,
            i = n.params;
          let r = e.closest(`.${i.slideClass}, swiper-slide`);
          !r &&
            n.isElement &&
            t &&
            t.length > 1 &&
            t.includes(e) &&
            [...t.slice(t.indexOf(e) + 1, t.length)].forEach((e) => {
              !r &&
                e.matches &&
                e.matches(`.${i.slideClass}, swiper-slide`) &&
                (r = e);
            });
          let a,
            o = !1;
          if (r)
            for (let e = 0; e < n.slides.length; e += 1)
              if (n.slides[e] === r) {
                ((o = !0), (a = e));
                break;
              }
          if (!r || !o)
            return ((n.clickedSlide = void 0), void (n.clickedIndex = void 0));
          ((n.clickedSlide = r),
            n.virtual && n.params.virtual.enabled
              ? (n.clickedIndex = parseInt(
                  r.getAttribute("data-swiper-slide-index"),
                  10,
                ))
              : (n.clickedIndex = a),
            i.slideToClickedSlide &&
              void 0 !== n.clickedIndex &&
              n.clickedIndex !== n.activeIndex &&
              n.slideToClickedSlide());
        },
      };
      var y = {
        getTranslate: function (e) {
          void 0 === e && (e = this.isHorizontal() ? "x" : "y");
          const {
            params: t,
            rtlTranslate: n,
            translate: i,
            wrapperEl: a,
          } = this;
          if (t.virtualTranslate) return n ? -i : i;
          if (t.cssMode) return i;
          let o = (0, r.j)(a, e);
          return ((o += this.cssOverflowAdjustment()), n && (o = -o), o || 0);
        },
        setTranslate: function (e, t) {
          const n = this,
            { rtlTranslate: i, params: r, wrapperEl: a, progress: o } = n;
          let s,
            l = 0,
            c = 0;
          (n.isHorizontal() ? (l = i ? -e : e) : (c = e),
            r.roundLengths && ((l = Math.floor(l)), (c = Math.floor(c))),
            (n.previousTranslate = n.translate),
            (n.translate = n.isHorizontal() ? l : c),
            r.cssMode
              ? (a[n.isHorizontal() ? "scrollLeft" : "scrollTop"] =
                  n.isHorizontal() ? -l : -c)
              : r.virtualTranslate ||
                (n.isHorizontal()
                  ? (l -= n.cssOverflowAdjustment())
                  : (c -= n.cssOverflowAdjustment()),
                (a.style.transform = `translate3d(${l}px, ${c}px, 0px)`)));
          const d = n.maxTranslate() - n.minTranslate();
          ((s = 0 === d ? 0 : (e - n.minTranslate()) / d),
            s !== o && n.updateProgress(e),
            n.emit("setTranslate", n.translate, t));
        },
        minTranslate: function () {
          return -this.snapGrid[0];
        },
        maxTranslate: function () {
          return -this.snapGrid[this.snapGrid.length - 1];
        },
        translateTo: function (e, t, n, i, a) {
          (void 0 === e && (e = 0),
            void 0 === t && (t = this.params.speed),
            void 0 === n && (n = !0),
            void 0 === i && (i = !0));
          const o = this,
            { params: s, wrapperEl: l } = o;
          if (o.animating && s.preventInteractionOnTransition) return !1;
          const c = o.minTranslate(),
            d = o.maxTranslate();
          let u;
          if (
            ((u = i && e > c ? c : i && e < d ? d : e),
            o.updateProgress(u),
            s.cssMode)
          ) {
            const e = o.isHorizontal();
            if (0 === t) l[e ? "scrollLeft" : "scrollTop"] = -u;
            else {
              if (!o.support.smoothScroll)
                return (
                  (0, r.r)({
                    swiper: o,
                    targetPosition: -u,
                    side: e ? "left" : "top",
                  }),
                  !0
                );
              l.scrollTo({ [e ? "left" : "top"]: -u, behavior: "smooth" });
            }
            return !0;
          }
          return (
            0 === t
              ? (o.setTransition(0),
                o.setTranslate(u),
                n &&
                  (o.emit("beforeTransitionStart", t, a),
                  o.emit("transitionEnd")))
              : (o.setTransition(t),
                o.setTranslate(u),
                n &&
                  (o.emit("beforeTransitionStart", t, a),
                  o.emit("transitionStart")),
                o.animating ||
                  ((o.animating = !0),
                  o.onTranslateToWrapperTransitionEnd ||
                    (o.onTranslateToWrapperTransitionEnd = function (e) {
                      o &&
                        !o.destroyed &&
                        e.target === this &&
                        (o.wrapperEl.removeEventListener(
                          "transitionend",
                          o.onTranslateToWrapperTransitionEnd,
                        ),
                        (o.onTranslateToWrapperTransitionEnd = null),
                        delete o.onTranslateToWrapperTransitionEnd,
                        (o.animating = !1),
                        n && o.emit("transitionEnd"));
                    }),
                  o.wrapperEl.addEventListener(
                    "transitionend",
                    o.onTranslateToWrapperTransitionEnd,
                  ))),
            !0
          );
        },
      };
      function w(e) {
        let { swiper: t, runCallbacks: n, direction: i, step: r } = e;
        const { activeIndex: a, previousIndex: o } = t;
        let s = i;
        if (
          (s || (s = a > o ? "next" : a < o ? "prev" : "reset"),
          t.emit(`transition${r}`),
          n && a !== o)
        ) {
          if ("reset" === s) return void t.emit(`slideResetTransition${r}`);
          (t.emit(`slideChangeTransition${r}`),
            "next" === s
              ? t.emit(`slideNextTransition${r}`)
              : t.emit(`slidePrevTransition${r}`));
        }
      }
      var b = {
        slideTo: function (e, t, n, i, a) {
          (void 0 === e && (e = 0),
            void 0 === n && (n = !0),
            "string" == typeof e && (e = parseInt(e, 10)));
          const o = this;
          let s = e;
          s < 0 && (s = 0);
          const {
            params: l,
            snapGrid: c,
            slidesGrid: d,
            previousIndex: u,
            activeIndex: p,
            rtlTranslate: f,
            wrapperEl: h,
            enabled: m,
          } = o;
          if (
            (!m && !i && !a) ||
            o.destroyed ||
            (o.animating && l.preventInteractionOnTransition)
          )
            return !1;
          void 0 === t && (t = o.params.speed);
          const v = Math.min(o.params.slidesPerGroupSkip, s);
          let g = v + Math.floor((s - v) / o.params.slidesPerGroup);
          g >= c.length && (g = c.length - 1);
          const y = -c[g];
          if (l.normalizeSlideIndex)
            for (let e = 0; e < d.length; e += 1) {
              const t = -Math.floor(100 * y),
                n = Math.floor(100 * d[e]),
                i = Math.floor(100 * d[e + 1]);
              void 0 !== d[e + 1]
                ? t >= n && t < i - (i - n) / 2
                  ? (s = e)
                  : t >= n && t < i && (s = e + 1)
                : t >= n && (s = e);
            }
          if (o.initialized && s !== p) {
            if (
              !o.allowSlideNext &&
              (f
                ? y > o.translate && y > o.minTranslate()
                : y < o.translate && y < o.minTranslate())
            )
              return !1;
            if (
              !o.allowSlidePrev &&
              y > o.translate &&
              y > o.maxTranslate() &&
              (p || 0) !== s
            )
              return !1;
          }
          let w;
          if (
            (s !== (u || 0) && n && o.emit("beforeSlideChangeStart"),
            o.updateProgress(y),
            (w = s > p ? "next" : s < p ? "prev" : "reset"),
            (f && -y === o.translate) || (!f && y === o.translate))
          )
            return (
              o.updateActiveIndex(s),
              l.autoHeight && o.updateAutoHeight(),
              o.updateSlidesClasses(),
              "slide" !== l.effect && o.setTranslate(y),
              "reset" !== w && (o.transitionStart(n, w), o.transitionEnd(n, w)),
              !1
            );
          if (l.cssMode) {
            const e = o.isHorizontal(),
              n = f ? y : -y;
            if (0 === t) {
              const t = o.virtual && o.params.virtual.enabled;
              (t &&
                ((o.wrapperEl.style.scrollSnapType = "none"),
                (o._immediateVirtual = !0)),
                t && !o._cssModeVirtualInitialSet && o.params.initialSlide > 0
                  ? ((o._cssModeVirtualInitialSet = !0),
                    requestAnimationFrame(() => {
                      h[e ? "scrollLeft" : "scrollTop"] = n;
                    }))
                  : (h[e ? "scrollLeft" : "scrollTop"] = n),
                t &&
                  requestAnimationFrame(() => {
                    ((o.wrapperEl.style.scrollSnapType = ""),
                      (o._immediateVirtual = !1));
                  }));
            } else {
              if (!o.support.smoothScroll)
                return (
                  (0, r.r)({
                    swiper: o,
                    targetPosition: n,
                    side: e ? "left" : "top",
                  }),
                  !0
                );
              h.scrollTo({ [e ? "left" : "top"]: n, behavior: "smooth" });
            }
            return !0;
          }
          return (
            o.setTransition(t),
            o.setTranslate(y),
            o.updateActiveIndex(s),
            o.updateSlidesClasses(),
            o.emit("beforeTransitionStart", t, i),
            o.transitionStart(n, w),
            0 === t
              ? o.transitionEnd(n, w)
              : o.animating ||
                ((o.animating = !0),
                o.onSlideToWrapperTransitionEnd ||
                  (o.onSlideToWrapperTransitionEnd = function (e) {
                    o &&
                      !o.destroyed &&
                      e.target === this &&
                      (o.wrapperEl.removeEventListener(
                        "transitionend",
                        o.onSlideToWrapperTransitionEnd,
                      ),
                      (o.onSlideToWrapperTransitionEnd = null),
                      delete o.onSlideToWrapperTransitionEnd,
                      o.transitionEnd(n, w));
                  }),
                o.wrapperEl.addEventListener(
                  "transitionend",
                  o.onSlideToWrapperTransitionEnd,
                )),
            !0
          );
        },
        slideToLoop: function (e, t, n, i) {
          if (
            (void 0 === e && (e = 0),
            void 0 === n && (n = !0),
            "string" == typeof e)
          ) {
            e = parseInt(e, 10);
          }
          const r = this;
          if (r.destroyed) return;
          void 0 === t && (t = r.params.speed);
          const a = r.grid && r.params.grid && r.params.grid.rows > 1;
          let o = e;
          if (r.params.loop)
            if (r.virtual && r.params.virtual.enabled)
              o += r.virtual.slidesBefore;
            else {
              let e;
              if (a) {
                const t = o * r.params.grid.rows;
                e = r.slides.filter(
                  (e) => 1 * e.getAttribute("data-swiper-slide-index") === t,
                )[0].column;
              } else e = r.getSlideIndexByData(o);
              const t = a
                  ? Math.ceil(r.slides.length / r.params.grid.rows)
                  : r.slides.length,
                { centeredSlides: n } = r.params;
              let s = r.params.slidesPerView;
              "auto" === s
                ? (s = r.slidesPerViewDynamic())
                : ((s = Math.ceil(parseFloat(r.params.slidesPerView, 10))),
                  n && s % 2 == 0 && (s += 1));
              let l = t - e < s;
              if (
                (n && (l = l || e < Math.ceil(s / 2)),
                i && n && "auto" !== r.params.slidesPerView && !a && (l = !1),
                l)
              ) {
                const i = n
                  ? e < r.activeIndex
                    ? "prev"
                    : "next"
                  : e - r.activeIndex - 1 < r.params.slidesPerView
                    ? "next"
                    : "prev";
                r.loopFix({
                  direction: i,
                  slideTo: !0,
                  activeSlideIndex: "next" === i ? e + 1 : e - t + 1,
                  slideRealIndex: "next" === i ? r.realIndex : void 0,
                });
              }
              if (a) {
                const e = o * r.params.grid.rows;
                o = r.slides.filter(
                  (t) => 1 * t.getAttribute("data-swiper-slide-index") === e,
                )[0].column;
              } else o = r.getSlideIndexByData(o);
            }
          return (
            requestAnimationFrame(() => {
              r.slideTo(o, t, n, i);
            }),
            r
          );
        },
        slideNext: function (e, t, n) {
          void 0 === t && (t = !0);
          const i = this,
            { enabled: r, params: a, animating: o } = i;
          if (!r || i.destroyed) return i;
          void 0 === e && (e = i.params.speed);
          let s = a.slidesPerGroup;
          "auto" === a.slidesPerView &&
            1 === a.slidesPerGroup &&
            a.slidesPerGroupAuto &&
            (s = Math.max(i.slidesPerViewDynamic("current", !0), 1));
          const l = i.activeIndex < a.slidesPerGroupSkip ? 1 : s,
            c = i.virtual && a.virtual.enabled;
          if (a.loop) {
            if (o && !c && a.loopPreventsSliding) return !1;
            if (
              (i.loopFix({ direction: "next" }),
              (i._clientLeft = i.wrapperEl.clientLeft),
              i.activeIndex === i.slides.length - 1 && a.cssMode)
            )
              return (
                requestAnimationFrame(() => {
                  i.slideTo(i.activeIndex + l, e, t, n);
                }),
                !0
              );
          }
          return a.rewind && i.isEnd
            ? i.slideTo(0, e, t, n)
            : i.slideTo(i.activeIndex + l, e, t, n);
        },
        slidePrev: function (e, t, n) {
          void 0 === t && (t = !0);
          const i = this,
            {
              params: r,
              snapGrid: a,
              slidesGrid: o,
              rtlTranslate: s,
              enabled: l,
              animating: c,
            } = i;
          if (!l || i.destroyed) return i;
          void 0 === e && (e = i.params.speed);
          const d = i.virtual && r.virtual.enabled;
          if (r.loop) {
            if (c && !d && r.loopPreventsSliding) return !1;
            (i.loopFix({ direction: "prev" }),
              (i._clientLeft = i.wrapperEl.clientLeft));
          }
          function u(e) {
            return e < 0 ? -Math.floor(Math.abs(e)) : Math.floor(e);
          }
          const p = u(s ? i.translate : -i.translate),
            f = a.map((e) => u(e));
          let h = a[f.indexOf(p) - 1];
          if (void 0 === h && r.cssMode) {
            let e;
            (a.forEach((t, n) => {
              p >= t && (e = n);
            }),
              void 0 !== e && (h = a[e > 0 ? e - 1 : e]));
          }
          let m = 0;
          if (
            (void 0 !== h &&
              ((m = o.indexOf(h)),
              m < 0 && (m = i.activeIndex - 1),
              "auto" === r.slidesPerView &&
                1 === r.slidesPerGroup &&
                r.slidesPerGroupAuto &&
                ((m = m - i.slidesPerViewDynamic("previous", !0) + 1),
                (m = Math.max(m, 0)))),
            r.rewind && i.isBeginning)
          ) {
            const r =
              i.params.virtual && i.params.virtual.enabled && i.virtual
                ? i.virtual.slides.length - 1
                : i.slides.length - 1;
            return i.slideTo(r, e, t, n);
          }
          return r.loop && 0 === i.activeIndex && r.cssMode
            ? (requestAnimationFrame(() => {
                i.slideTo(m, e, t, n);
              }),
              !0)
            : i.slideTo(m, e, t, n);
        },
        slideReset: function (e, t, n) {
          void 0 === t && (t = !0);
          const i = this;
          if (!i.destroyed)
            return (
              void 0 === e && (e = i.params.speed),
              i.slideTo(i.activeIndex, e, t, n)
            );
        },
        slideToClosest: function (e, t, n, i) {
          (void 0 === t && (t = !0), void 0 === i && (i = 0.5));
          const r = this;
          if (r.destroyed) return;
          void 0 === e && (e = r.params.speed);
          let a = r.activeIndex;
          const o = Math.min(r.params.slidesPerGroupSkip, a),
            s = o + Math.floor((a - o) / r.params.slidesPerGroup),
            l = r.rtlTranslate ? r.translate : -r.translate;
          if (l >= r.snapGrid[s]) {
            const e = r.snapGrid[s];
            l - e > (r.snapGrid[s + 1] - e) * i &&
              (a += r.params.slidesPerGroup);
          } else {
            const e = r.snapGrid[s - 1];
            l - e <= (r.snapGrid[s] - e) * i && (a -= r.params.slidesPerGroup);
          }
          return (
            (a = Math.max(a, 0)),
            (a = Math.min(a, r.slidesGrid.length - 1)),
            r.slideTo(a, e, t, n)
          );
        },
        slideToClickedSlide: function () {
          const e = this;
          if (e.destroyed) return;
          const { params: t, slidesEl: n } = e,
            i =
              "auto" === t.slidesPerView
                ? e.slidesPerViewDynamic()
                : t.slidesPerView;
          let a,
            o = e.clickedIndex;
          const s = e.isElement ? "swiper-slide" : `.${t.slideClass}`;
          if (t.loop) {
            if (e.animating) return;
            ((a = parseInt(
              e.clickedSlide.getAttribute("data-swiper-slide-index"),
              10,
            )),
              t.centeredSlides
                ? o < e.loopedSlides - i / 2 ||
                  o > e.slides.length - e.loopedSlides + i / 2
                  ? (e.loopFix(),
                    (o = e.getSlideIndex(
                      (0, r.e)(n, `${s}[data-swiper-slide-index="${a}"]`)[0],
                    )),
                    (0, r.n)(() => {
                      e.slideTo(o);
                    }))
                  : e.slideTo(o)
                : o > e.slides.length - i
                  ? (e.loopFix(),
                    (o = e.getSlideIndex(
                      (0, r.e)(n, `${s}[data-swiper-slide-index="${a}"]`)[0],
                    )),
                    (0, r.n)(() => {
                      e.slideTo(o);
                    }))
                  : e.slideTo(o));
          } else e.slideTo(o);
        },
      };
      var E = {
        loopCreate: function (e) {
          const t = this,
            { params: n, slidesEl: i } = t;
          if (!n.loop || (t.virtual && t.params.virtual.enabled)) return;
          const a = () => {
              (0, r.e)(i, `.${n.slideClass}, swiper-slide`).forEach((e, t) => {
                e.setAttribute("data-swiper-slide-index", t);
              });
            },
            o = t.grid && n.grid && n.grid.rows > 1,
            s = n.slidesPerGroup * (o ? n.grid.rows : 1),
            l = t.slides.length % s != 0,
            c = o && t.slides.length % n.grid.rows != 0,
            d = (e) => {
              for (let i = 0; i < e; i += 1) {
                const e = t.isElement
                  ? (0, r.c)("swiper-slide", [n.slideBlankClass])
                  : (0, r.c)("div", [n.slideClass, n.slideBlankClass]);
                t.slidesEl.append(e);
              }
            };
          if (l) {
            if (n.loopAddBlankSlides) {
              (d(s - (t.slides.length % s)),
                t.recalcSlides(),
                t.updateSlides());
            } else
              (0, r.t)(
                "Swiper Loop Warning: The number of slides is not even to slidesPerGroup, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)",
              );
            a();
          } else if (c) {
            if (n.loopAddBlankSlides) {
              (d(n.grid.rows - (t.slides.length % n.grid.rows)),
                t.recalcSlides(),
                t.updateSlides());
            } else
              (0, r.t)(
                "Swiper Loop Warning: The number of slides is not even to grid.rows, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)",
              );
            a();
          } else a();
          t.loopFix({
            slideRealIndex: e,
            direction: n.centeredSlides ? void 0 : "next",
          });
        },
        loopFix: function (e) {
          let {
            slideRealIndex: t,
            slideTo: n = !0,
            direction: i,
            setTranslate: a,
            activeSlideIndex: o,
            byController: s,
            byMousewheel: l,
          } = void 0 === e ? {} : e;
          const c = this;
          if (!c.params.loop) return;
          c.emit("beforeLoopFix");
          const {
              slides: d,
              allowSlidePrev: u,
              allowSlideNext: p,
              slidesEl: f,
              params: h,
            } = c,
            { centeredSlides: m } = h;
          if (
            ((c.allowSlidePrev = !0),
            (c.allowSlideNext = !0),
            c.virtual && h.virtual.enabled)
          )
            return (
              n &&
                (h.centeredSlides || 0 !== c.snapIndex
                  ? h.centeredSlides && c.snapIndex < h.slidesPerView
                    ? c.slideTo(
                        c.virtual.slides.length + c.snapIndex,
                        0,
                        !1,
                        !0,
                      )
                    : c.snapIndex === c.snapGrid.length - 1 &&
                      c.slideTo(c.virtual.slidesBefore, 0, !1, !0)
                  : c.slideTo(c.virtual.slides.length, 0, !1, !0)),
              (c.allowSlidePrev = u),
              (c.allowSlideNext = p),
              void c.emit("loopFix")
            );
          let v = h.slidesPerView;
          "auto" === v
            ? (v = c.slidesPerViewDynamic())
            : ((v = Math.ceil(parseFloat(h.slidesPerView, 10))),
              m && v % 2 == 0 && (v += 1));
          const g = h.slidesPerGroupAuto ? v : h.slidesPerGroup;
          let y = g;
          (y % g != 0 && (y += g - (y % g)),
            (y += h.loopAdditionalSlides),
            (c.loopedSlides = y));
          const w = c.grid && h.grid && h.grid.rows > 1;
          d.length < v + y
            ? (0, r.t)(
                "Swiper Loop Warning: The number of slides is not enough for loop mode, it will be disabled and not function properly. You need to add more slides (or make duplicates) or lower the values of slidesPerView and slidesPerGroup parameters",
              )
            : w &&
              "row" === h.grid.fill &&
              (0, r.t)(
                "Swiper Loop Warning: Loop mode is not compatible with grid.fill = `row`",
              );
          const b = [],
            E = [];
          let S = c.activeIndex;
          void 0 === o
            ? (o = c.getSlideIndex(
                d.filter((e) => e.classList.contains(h.slideActiveClass))[0],
              ))
            : (S = o);
          const x = "next" === i || !i,
            T = "prev" === i || !i;
          let L = 0,
            C = 0;
          const M = w ? Math.ceil(d.length / h.grid.rows) : d.length,
            k = (w ? d[o].column : o) + (m && void 0 === a ? -v / 2 + 0.5 : 0);
          if (k < y) {
            L = Math.max(y - k, g);
            for (let e = 0; e < y - k; e += 1) {
              const t = e - Math.floor(e / M) * M;
              if (w) {
                const e = M - t - 1;
                for (let t = d.length - 1; t >= 0; t -= 1)
                  d[t].column === e && b.push(t);
              } else b.push(M - t - 1);
            }
          } else if (k + v > M - y) {
            C = Math.max(k - (M - 2 * y), g);
            for (let e = 0; e < C; e += 1) {
              const t = e - Math.floor(e / M) * M;
              w
                ? d.forEach((e, n) => {
                    e.column === t && E.push(n);
                  })
                : E.push(t);
            }
          }
          if (
            ((c.__preventObserver__ = !0),
            requestAnimationFrame(() => {
              c.__preventObserver__ = !1;
            }),
            T &&
              b.forEach((e) => {
                ((d[e].swiperLoopMoveDOM = !0),
                  f.prepend(d[e]),
                  (d[e].swiperLoopMoveDOM = !1));
              }),
            x &&
              E.forEach((e) => {
                ((d[e].swiperLoopMoveDOM = !0),
                  f.append(d[e]),
                  (d[e].swiperLoopMoveDOM = !1));
              }),
            c.recalcSlides(),
            "auto" === h.slidesPerView
              ? c.updateSlides()
              : w &&
                ((b.length > 0 && T) || (E.length > 0 && x)) &&
                c.slides.forEach((e, t) => {
                  c.grid.updateSlide(t, e, c.slides);
                }),
            h.watchSlidesProgress && c.updateSlidesOffset(),
            n)
          )
            if (b.length > 0 && T) {
              if (void 0 === t) {
                const e = c.slidesGrid[S],
                  t = c.slidesGrid[S + L] - e;
                l
                  ? c.setTranslate(c.translate - t)
                  : (c.slideTo(S + Math.ceil(L), 0, !1, !0),
                    a &&
                      ((c.touchEventsData.startTranslate =
                        c.touchEventsData.startTranslate - t),
                      (c.touchEventsData.currentTranslate =
                        c.touchEventsData.currentTranslate - t)));
              } else if (a) {
                const e = w ? b.length / h.grid.rows : b.length;
                (c.slideTo(c.activeIndex + e, 0, !1, !0),
                  (c.touchEventsData.currentTranslate = c.translate));
              }
            } else if (E.length > 0 && x)
              if (void 0 === t) {
                const e = c.slidesGrid[S],
                  t = c.slidesGrid[S - C] - e;
                l
                  ? c.setTranslate(c.translate - t)
                  : (c.slideTo(S - C, 0, !1, !0),
                    a &&
                      ((c.touchEventsData.startTranslate =
                        c.touchEventsData.startTranslate - t),
                      (c.touchEventsData.currentTranslate =
                        c.touchEventsData.currentTranslate - t)));
              } else {
                const e = w ? E.length / h.grid.rows : E.length;
                c.slideTo(c.activeIndex - e, 0, !1, !0);
              }
          if (
            ((c.allowSlidePrev = u),
            (c.allowSlideNext = p),
            c.controller && c.controller.control && !s)
          ) {
            const e = {
              slideRealIndex: t,
              direction: i,
              setTranslate: a,
              activeSlideIndex: o,
              byController: !0,
            };
            Array.isArray(c.controller.control)
              ? c.controller.control.forEach((t) => {
                  !t.destroyed &&
                    t.params.loop &&
                    t.loopFix({
                      ...e,
                      slideTo: t.params.slidesPerView === h.slidesPerView && n,
                    });
                })
              : c.controller.control instanceof c.constructor &&
                c.controller.control.params.loop &&
                c.controller.control.loopFix({
                  ...e,
                  slideTo:
                    c.controller.control.params.slidesPerView ===
                      h.slidesPerView && n,
                });
          }
          c.emit("loopFix");
        },
        loopDestroy: function () {
          const e = this,
            { params: t, slidesEl: n } = e;
          if (!t.loop || (e.virtual && e.params.virtual.enabled)) return;
          e.recalcSlides();
          const i = [];
          (e.slides.forEach((e) => {
            const t =
              void 0 === e.swiperSlideIndex
                ? 1 * e.getAttribute("data-swiper-slide-index")
                : e.swiperSlideIndex;
            i[t] = e;
          }),
            e.slides.forEach((e) => {
              e.removeAttribute("data-swiper-slide-index");
            }),
            i.forEach((e) => {
              n.append(e);
            }),
            e.recalcSlides(),
            e.slideTo(e.realIndex, 0));
        },
      };
      function S(e, t, n) {
        const r = (0, i.a)(),
          { params: a } = e,
          o = a.edgeSwipeDetection,
          s = a.edgeSwipeThreshold;
        return (
          !o ||
          !(n <= s || n >= r.innerWidth - s) ||
          ("prevent" === o && (t.preventDefault(), !0))
        );
      }
      function x(e) {
        const t = this,
          n = (0, i.g)();
        let a = e;
        a.originalEvent && (a = a.originalEvent);
        const o = t.touchEventsData;
        if ("pointerdown" === a.type) {
          if (null !== o.pointerId && o.pointerId !== a.pointerId) return;
          o.pointerId = a.pointerId;
        } else
          "touchstart" === a.type &&
            1 === a.targetTouches.length &&
            (o.touchId = a.targetTouches[0].identifier);
        if ("touchstart" === a.type)
          return void S(t, a, a.targetTouches[0].pageX);
        const { params: s, touches: l, enabled: c } = t;
        if (!c) return;
        if (!s.simulateTouch && "mouse" === a.pointerType) return;
        if (t.animating && s.preventInteractionOnTransition) return;
        !t.animating && s.cssMode && s.loop && t.loopFix();
        let d = a.target;
        if ("wrapper" === s.touchEventsTarget && !t.wrapperEl.contains(d))
          return;
        if ("which" in a && 3 === a.which) return;
        if ("button" in a && a.button > 0) return;
        if (o.isTouched && o.isMoved) return;
        const u = !!s.noSwipingClass && "" !== s.noSwipingClass,
          p = a.composedPath ? a.composedPath() : a.path;
        u && a.target && a.target.shadowRoot && p && (d = p[0]);
        const f = s.noSwipingSelector
            ? s.noSwipingSelector
            : `.${s.noSwipingClass}`,
          h = !(!a.target || !a.target.shadowRoot);
        if (
          s.noSwiping &&
          (h
            ? (function (e, t) {
                return (
                  void 0 === t && (t = this),
                  (function t(n) {
                    if (!n || n === (0, i.g)() || n === (0, i.a)()) return null;
                    n.assignedSlot && (n = n.assignedSlot);
                    const r = n.closest(e);
                    return r || n.getRootNode
                      ? r || t(n.getRootNode().host)
                      : null;
                  })(t)
                );
              })(f, d)
            : d.closest(f))
        )
          return void (t.allowClick = !0);
        if (s.swipeHandler && !d.closest(s.swipeHandler)) return;
        ((l.currentX = a.pageX), (l.currentY = a.pageY));
        const m = l.currentX,
          v = l.currentY;
        if (!S(t, a, m)) return;
        (Object.assign(o, {
          isTouched: !0,
          isMoved: !1,
          allowTouchCallbacks: !0,
          isScrolling: void 0,
          startMoving: void 0,
        }),
          (l.startX = m),
          (l.startY = v),
          (o.touchStartTime = (0, r.d)()),
          (t.allowClick = !0),
          t.updateSize(),
          (t.swipeDirection = void 0),
          s.threshold > 0 && (o.allowThresholdMove = !1));
        let g = !0;
        (d.matches(o.focusableElements) &&
          ((g = !1), "SELECT" === d.nodeName && (o.isTouched = !1)),
          n.activeElement &&
            n.activeElement.matches(o.focusableElements) &&
            n.activeElement !== d &&
            n.activeElement.blur());
        const y = g && t.allowTouchMove && s.touchStartPreventDefault;
        ((!s.touchStartForcePreventDefault && !y) ||
          d.isContentEditable ||
          a.preventDefault(),
          s.freeMode &&
            s.freeMode.enabled &&
            t.freeMode &&
            t.animating &&
            !s.cssMode &&
            t.freeMode.onTouchStart(),
          t.emit("touchStart", a));
      }
      function T(e) {
        const t = (0, i.g)(),
          n = this,
          a = n.touchEventsData,
          { params: o, touches: s, rtlTranslate: l, enabled: c } = n;
        if (!c) return;
        if (!o.simulateTouch && "mouse" === e.pointerType) return;
        let d,
          u = e;
        if (
          (u.originalEvent && (u = u.originalEvent), "pointermove" === u.type)
        ) {
          if (null !== a.touchId) return;
          if (u.pointerId !== a.pointerId) return;
        }
        if ("touchmove" === u.type) {
          if (
            ((d = [...u.changedTouches].filter(
              (e) => e.identifier === a.touchId,
            )[0]),
            !d || d.identifier !== a.touchId)
          )
            return;
        } else d = u;
        if (!a.isTouched)
          return void (
            a.startMoving &&
            a.isScrolling &&
            n.emit("touchMoveOpposite", u)
          );
        const p = d.pageX,
          f = d.pageY;
        if (u.preventedByNestedSwiper)
          return ((s.startX = p), void (s.startY = f));
        if (!n.allowTouchMove)
          return (
            u.target.matches(a.focusableElements) || (n.allowClick = !1),
            void (
              a.isTouched &&
              (Object.assign(s, {
                startX: p,
                startY: f,
                currentX: p,
                currentY: f,
              }),
              (a.touchStartTime = (0, r.d)()))
            )
          );
        if (o.touchReleaseOnEdges && !o.loop)
          if (n.isVertical()) {
            if (
              (f < s.startY && n.translate <= n.maxTranslate()) ||
              (f > s.startY && n.translate >= n.minTranslate())
            )
              return ((a.isTouched = !1), void (a.isMoved = !1));
          } else if (
            (p < s.startX && n.translate <= n.maxTranslate()) ||
            (p > s.startX && n.translate >= n.minTranslate())
          )
            return;
        if (
          t.activeElement &&
          u.target === t.activeElement &&
          u.target.matches(a.focusableElements)
        )
          return ((a.isMoved = !0), void (n.allowClick = !1));
        (a.allowTouchCallbacks && n.emit("touchMove", u),
          (s.previousX = s.currentX),
          (s.previousY = s.currentY),
          (s.currentX = p),
          (s.currentY = f));
        const h = s.currentX - s.startX,
          m = s.currentY - s.startY;
        if (
          n.params.threshold &&
          Math.sqrt(h ** 2 + m ** 2) < n.params.threshold
        )
          return;
        if (void 0 === a.isScrolling) {
          let e;
          (n.isHorizontal() && s.currentY === s.startY) ||
          (n.isVertical() && s.currentX === s.startX)
            ? (a.isScrolling = !1)
            : h * h + m * m >= 25 &&
              ((e = (180 * Math.atan2(Math.abs(m), Math.abs(h))) / Math.PI),
              (a.isScrolling = n.isHorizontal()
                ? e > o.touchAngle
                : 90 - e > o.touchAngle));
        }
        if (
          (a.isScrolling && n.emit("touchMoveOpposite", u),
          void 0 === a.startMoving &&
            ((s.currentX === s.startX && s.currentY === s.startY) ||
              (a.startMoving = !0)),
          a.isScrolling ||
            ("touchmove" === u.type && a.preventTouchMoveFromPointerMove))
        )
          return void (a.isTouched = !1);
        if (!a.startMoving) return;
        ((n.allowClick = !1),
          !o.cssMode && u.cancelable && u.preventDefault(),
          o.touchMoveStopPropagation && !o.nested && u.stopPropagation());
        let v = n.isHorizontal() ? h : m,
          g = n.isHorizontal()
            ? s.currentX - s.previousX
            : s.currentY - s.previousY;
        (o.oneWayMovement &&
          ((v = Math.abs(v) * (l ? 1 : -1)), (g = Math.abs(g) * (l ? 1 : -1))),
          (s.diff = v),
          (v *= o.touchRatio),
          l && ((v = -v), (g = -g)));
        const y = n.touchesDirection;
        ((n.swipeDirection = v > 0 ? "prev" : "next"),
          (n.touchesDirection = g > 0 ? "prev" : "next"));
        const w = n.params.loop && !o.cssMode,
          b =
            ("next" === n.touchesDirection && n.allowSlideNext) ||
            ("prev" === n.touchesDirection && n.allowSlidePrev);
        if (!a.isMoved) {
          if (
            (w && b && n.loopFix({ direction: n.swipeDirection }),
            (a.startTranslate = n.getTranslate()),
            n.setTransition(0),
            n.animating)
          ) {
            const e = new window.CustomEvent("transitionend", {
              bubbles: !0,
              cancelable: !0,
              detail: { bySwiperTouchMove: !0 },
            });
            n.wrapperEl.dispatchEvent(e);
          }
          ((a.allowMomentumBounce = !1),
            !o.grabCursor ||
              (!0 !== n.allowSlideNext && !0 !== n.allowSlidePrev) ||
              n.setGrabCursor(!0),
            n.emit("sliderFirstMove", u));
        }
        if (
          (new Date().getTime(),
          a.isMoved &&
            a.allowThresholdMove &&
            y !== n.touchesDirection &&
            w &&
            b &&
            Math.abs(v) >= 1)
        )
          return (
            Object.assign(s, {
              startX: p,
              startY: f,
              currentX: p,
              currentY: f,
              startTranslate: a.currentTranslate,
            }),
            (a.loopSwapReset = !0),
            void (a.startTranslate = a.currentTranslate)
          );
        (n.emit("sliderMove", u),
          (a.isMoved = !0),
          (a.currentTranslate = v + a.startTranslate));
        let E = !0,
          S = o.resistanceRatio;
        if (
          (o.touchReleaseOnEdges && (S = 0),
          v > 0
            ? (w &&
                b &&
                a.allowThresholdMove &&
                a.currentTranslate >
                  (o.centeredSlides
                    ? n.minTranslate() - n.slidesSizesGrid[n.activeIndex + 1]
                    : n.minTranslate()) &&
                n.loopFix({
                  direction: "prev",
                  setTranslate: !0,
                  activeSlideIndex: 0,
                }),
              a.currentTranslate > n.minTranslate() &&
                ((E = !1),
                o.resistance &&
                  (a.currentTranslate =
                    n.minTranslate() -
                    1 +
                    (-n.minTranslate() + a.startTranslate + v) ** S)))
            : v < 0 &&
              (w &&
                b &&
                a.allowThresholdMove &&
                a.currentTranslate <
                  (o.centeredSlides
                    ? n.maxTranslate() +
                      n.slidesSizesGrid[n.slidesSizesGrid.length - 1]
                    : n.maxTranslate()) &&
                n.loopFix({
                  direction: "next",
                  setTranslate: !0,
                  activeSlideIndex:
                    n.slides.length -
                    ("auto" === o.slidesPerView
                      ? n.slidesPerViewDynamic()
                      : Math.ceil(parseFloat(o.slidesPerView, 10))),
                }),
              a.currentTranslate < n.maxTranslate() &&
                ((E = !1),
                o.resistance &&
                  (a.currentTranslate =
                    n.maxTranslate() +
                    1 -
                    (n.maxTranslate() - a.startTranslate - v) ** S))),
          E && (u.preventedByNestedSwiper = !0),
          !n.allowSlideNext &&
            "next" === n.swipeDirection &&
            a.currentTranslate < a.startTranslate &&
            (a.currentTranslate = a.startTranslate),
          !n.allowSlidePrev &&
            "prev" === n.swipeDirection &&
            a.currentTranslate > a.startTranslate &&
            (a.currentTranslate = a.startTranslate),
          n.allowSlidePrev ||
            n.allowSlideNext ||
            (a.currentTranslate = a.startTranslate),
          o.threshold > 0)
        ) {
          if (!(Math.abs(v) > o.threshold || a.allowThresholdMove))
            return void (a.currentTranslate = a.startTranslate);
          if (!a.allowThresholdMove)
            return (
              (a.allowThresholdMove = !0),
              (s.startX = s.currentX),
              (s.startY = s.currentY),
              (a.currentTranslate = a.startTranslate),
              void (s.diff = n.isHorizontal()
                ? s.currentX - s.startX
                : s.currentY - s.startY)
            );
        }
        o.followFinger &&
          !o.cssMode &&
          (((o.freeMode && o.freeMode.enabled && n.freeMode) ||
            o.watchSlidesProgress) &&
            (n.updateActiveIndex(), n.updateSlidesClasses()),
          o.freeMode &&
            o.freeMode.enabled &&
            n.freeMode &&
            n.freeMode.onTouchMove(),
          n.updateProgress(a.currentTranslate),
          n.setTranslate(a.currentTranslate));
      }
      function L(e) {
        const t = this,
          n = t.touchEventsData;
        let i,
          a = e;
        a.originalEvent && (a = a.originalEvent);
        if ("touchend" === a.type || "touchcancel" === a.type) {
          if (
            ((i = [...a.changedTouches].filter(
              (e) => e.identifier === n.touchId,
            )[0]),
            !i || i.identifier !== n.touchId)
          )
            return;
        } else {
          if (null !== n.touchId) return;
          if (a.pointerId !== n.pointerId) return;
          i = a;
        }
        if (
          [
            "pointercancel",
            "pointerout",
            "pointerleave",
            "contextmenu",
          ].includes(a.type)
        ) {
          if (
            !(
              ["pointercancel", "contextmenu"].includes(a.type) &&
              (t.browser.isSafari || t.browser.isWebView)
            )
          )
            return;
        }
        ((n.pointerId = null), (n.touchId = null));
        const {
          params: o,
          touches: s,
          rtlTranslate: l,
          slidesGrid: c,
          enabled: d,
        } = t;
        if (!d) return;
        if (!o.simulateTouch && "mouse" === a.pointerType) return;
        if (
          (n.allowTouchCallbacks && t.emit("touchEnd", a),
          (n.allowTouchCallbacks = !1),
          !n.isTouched)
        )
          return (
            n.isMoved && o.grabCursor && t.setGrabCursor(!1),
            (n.isMoved = !1),
            void (n.startMoving = !1)
          );
        o.grabCursor &&
          n.isMoved &&
          n.isTouched &&
          (!0 === t.allowSlideNext || !0 === t.allowSlidePrev) &&
          t.setGrabCursor(!1);
        const u = (0, r.d)(),
          p = u - n.touchStartTime;
        if (t.allowClick) {
          const e = a.path || (a.composedPath && a.composedPath());
          (t.updateClickedSlide((e && e[0]) || a.target, e),
            t.emit("tap click", a),
            p < 300 &&
              u - n.lastClickTime < 300 &&
              t.emit("doubleTap doubleClick", a));
        }
        if (
          ((n.lastClickTime = (0, r.d)()),
          (0, r.n)(() => {
            t.destroyed || (t.allowClick = !0);
          }),
          !n.isTouched ||
            !n.isMoved ||
            !t.swipeDirection ||
            (0 === s.diff && !n.loopSwapReset) ||
            (n.currentTranslate === n.startTranslate && !n.loopSwapReset))
        )
          return (
            (n.isTouched = !1),
            (n.isMoved = !1),
            void (n.startMoving = !1)
          );
        let f;
        if (
          ((n.isTouched = !1),
          (n.isMoved = !1),
          (n.startMoving = !1),
          (f = o.followFinger
            ? l
              ? t.translate
              : -t.translate
            : -n.currentTranslate),
          o.cssMode)
        )
          return;
        if (o.freeMode && o.freeMode.enabled)
          return void t.freeMode.onTouchEnd({ currentPos: f });
        const h = f >= -t.maxTranslate() && !t.params.loop;
        let m = 0,
          v = t.slidesSizesGrid[0];
        for (
          let e = 0;
          e < c.length;
          e += e < o.slidesPerGroupSkip ? 1 : o.slidesPerGroup
        ) {
          const t = e < o.slidesPerGroupSkip - 1 ? 1 : o.slidesPerGroup;
          void 0 !== c[e + t]
            ? (h || (f >= c[e] && f < c[e + t])) &&
              ((m = e), (v = c[e + t] - c[e]))
            : (h || f >= c[e]) &&
              ((m = e), (v = c[c.length - 1] - c[c.length - 2]));
        }
        let g = null,
          y = null;
        o.rewind &&
          (t.isBeginning
            ? (y =
                o.virtual && o.virtual.enabled && t.virtual
                  ? t.virtual.slides.length - 1
                  : t.slides.length - 1)
            : t.isEnd && (g = 0));
        const w = (f - c[m]) / v,
          b = m < o.slidesPerGroupSkip - 1 ? 1 : o.slidesPerGroup;
        if (p > o.longSwipesMs) {
          if (!o.longSwipes) return void t.slideTo(t.activeIndex);
          ("next" === t.swipeDirection &&
            (w >= o.longSwipesRatio
              ? t.slideTo(o.rewind && t.isEnd ? g : m + b)
              : t.slideTo(m)),
            "prev" === t.swipeDirection &&
              (w > 1 - o.longSwipesRatio
                ? t.slideTo(m + b)
                : null !== y && w < 0 && Math.abs(w) > o.longSwipesRatio
                  ? t.slideTo(y)
                  : t.slideTo(m)));
        } else {
          if (!o.shortSwipes) return void t.slideTo(t.activeIndex);
          t.navigation &&
          (a.target === t.navigation.nextEl || a.target === t.navigation.prevEl)
            ? a.target === t.navigation.nextEl
              ? t.slideTo(m + b)
              : t.slideTo(m)
            : ("next" === t.swipeDirection && t.slideTo(null !== g ? g : m + b),
              "prev" === t.swipeDirection && t.slideTo(null !== y ? y : m));
        }
      }
      function C() {
        const e = this,
          { params: t, el: n } = e;
        if (n && 0 === n.offsetWidth) return;
        t.breakpoints && e.setBreakpoint();
        const { allowSlideNext: i, allowSlidePrev: r, snapGrid: a } = e,
          o = e.virtual && e.params.virtual.enabled;
        ((e.allowSlideNext = !0),
          (e.allowSlidePrev = !0),
          e.updateSize(),
          e.updateSlides(),
          e.updateSlidesClasses());
        const s = o && t.loop;
        (!("auto" === t.slidesPerView || t.slidesPerView > 1) ||
        !e.isEnd ||
        e.isBeginning ||
        e.params.centeredSlides ||
        s
          ? e.params.loop && !o
            ? e.slideToLoop(e.realIndex, 0, !1, !0)
            : e.slideTo(e.activeIndex, 0, !1, !0)
          : e.slideTo(e.slides.length - 1, 0, !1, !0),
          e.autoplay &&
            e.autoplay.running &&
            e.autoplay.paused &&
            (clearTimeout(e.autoplay.resizeTimeout),
            (e.autoplay.resizeTimeout = setTimeout(() => {
              e.autoplay &&
                e.autoplay.running &&
                e.autoplay.paused &&
                e.autoplay.resume();
            }, 500))),
          (e.allowSlidePrev = r),
          (e.allowSlideNext = i),
          e.params.watchOverflow && a !== e.snapGrid && e.checkOverflow());
      }
      function M(e) {
        const t = this;
        t.enabled &&
          (t.allowClick ||
            (t.params.preventClicks && e.preventDefault(),
            t.params.preventClicksPropagation &&
              t.animating &&
              (e.stopPropagation(), e.stopImmediatePropagation())));
      }
      function k() {
        const e = this,
          { wrapperEl: t, rtlTranslate: n, enabled: i } = e;
        if (!i) return;
        let r;
        ((e.previousTranslate = e.translate),
          e.isHorizontal()
            ? (e.translate = -t.scrollLeft)
            : (e.translate = -t.scrollTop),
          0 === e.translate && (e.translate = 0),
          e.updateActiveIndex(),
          e.updateSlidesClasses());
        const a = e.maxTranslate() - e.minTranslate();
        ((r = 0 === a ? 0 : (e.translate - e.minTranslate()) / a),
          r !== e.progress && e.updateProgress(n ? -e.translate : e.translate),
          e.emit("setTranslate", e.translate, !1));
      }
      function _(e) {
        const t = this;
        (h(t, e.target),
          t.params.cssMode ||
            ("auto" !== t.params.slidesPerView && !t.params.autoHeight) ||
            t.update());
      }
      function A() {
        const e = this;
        e.documentTouchHandlerProceeded ||
          ((e.documentTouchHandlerProceeded = !0),
          e.params.touchReleaseOnEdges && (e.el.style.touchAction = "auto"));
      }
      const P = (e, t) => {
        const n = (0, i.g)(),
          { params: r, el: a, wrapperEl: o, device: s } = e,
          l = !!r.nested,
          c = "on" === t ? "addEventListener" : "removeEventListener",
          d = t;
        a &&
          "string" != typeof a &&
          (n[c]("touchstart", e.onDocumentTouchStart, {
            passive: !1,
            capture: l,
          }),
          a[c]("touchstart", e.onTouchStart, { passive: !1 }),
          a[c]("pointerdown", e.onTouchStart, { passive: !1 }),
          n[c]("touchmove", e.onTouchMove, { passive: !1, capture: l }),
          n[c]("pointermove", e.onTouchMove, { passive: !1, capture: l }),
          n[c]("touchend", e.onTouchEnd, { passive: !0 }),
          n[c]("pointerup", e.onTouchEnd, { passive: !0 }),
          n[c]("pointercancel", e.onTouchEnd, { passive: !0 }),
          n[c]("touchcancel", e.onTouchEnd, { passive: !0 }),
          n[c]("pointerout", e.onTouchEnd, { passive: !0 }),
          n[c]("pointerleave", e.onTouchEnd, { passive: !0 }),
          n[c]("contextmenu", e.onTouchEnd, { passive: !0 }),
          (r.preventClicks || r.preventClicksPropagation) &&
            a[c]("click", e.onClick, !0),
          r.cssMode && o[c]("scroll", e.onScroll),
          r.updateOnWindowResize
            ? e[d](
                s.ios || s.android
                  ? "resize orientationchange observerUpdate"
                  : "resize observerUpdate",
                C,
                !0,
              )
            : e[d]("observerUpdate", C, !0),
          a[c]("load", e.onLoad, { capture: !0 }));
      };
      const O = (e, t) => e.grid && t.grid && t.grid.rows > 1;
      var I = {
        init: !0,
        direction: "horizontal",
        oneWayMovement: !1,
        swiperElementNodeName: "SWIPER-CONTAINER",
        touchEventsTarget: "wrapper",
        initialSlide: 0,
        speed: 300,
        cssMode: !1,
        updateOnWindowResize: !0,
        resizeObserver: !0,
        nested: !1,
        createElements: !1,
        eventsPrefix: "swiper",
        enabled: !0,
        focusableElements:
          "input, select, option, textarea, button, video, label",
        width: null,
        height: null,
        preventInteractionOnTransition: !1,
        userAgent: null,
        url: null,
        edgeSwipeDetection: !1,
        edgeSwipeThreshold: 20,
        autoHeight: !1,
        setWrapperSize: !1,
        virtualTranslate: !1,
        effect: "slide",
        breakpoints: void 0,
        breakpointsBase: "window",
        spaceBetween: 0,
        slidesPerView: 1,
        slidesPerGroup: 1,
        slidesPerGroupSkip: 0,
        slidesPerGroupAuto: !1,
        centeredSlides: !1,
        centeredSlidesBounds: !1,
        slidesOffsetBefore: 0,
        slidesOffsetAfter: 0,
        normalizeSlideIndex: !0,
        centerInsufficientSlides: !1,
        watchOverflow: !0,
        roundLengths: !1,
        touchRatio: 1,
        touchAngle: 45,
        simulateTouch: !0,
        shortSwipes: !0,
        longSwipes: !0,
        longSwipesRatio: 0.5,
        longSwipesMs: 300,
        followFinger: !0,
        allowTouchMove: !0,
        threshold: 5,
        touchMoveStopPropagation: !1,
        touchStartPreventDefault: !0,
        touchStartForcePreventDefault: !1,
        touchReleaseOnEdges: !1,
        uniqueNavElements: !0,
        resistance: !0,
        resistanceRatio: 0.85,
        watchSlidesProgress: !1,
        grabCursor: !1,
        preventClicks: !0,
        preventClicksPropagation: !0,
        slideToClickedSlide: !1,
        loop: !1,
        loopAddBlankSlides: !0,
        loopAdditionalSlides: 0,
        loopPreventsSliding: !0,
        rewind: !1,
        allowSlidePrev: !0,
        allowSlideNext: !0,
        swipeHandler: null,
        noSwiping: !0,
        noSwipingClass: "swiper-no-swiping",
        noSwipingSelector: null,
        passiveListeners: !0,
        maxBackfaceHiddenSlides: 10,
        containerModifierClass: "swiper-",
        slideClass: "swiper-slide",
        slideBlankClass: "swiper-slide-blank",
        slideActiveClass: "swiper-slide-active",
        slideVisibleClass: "swiper-slide-visible",
        slideFullyVisibleClass: "swiper-slide-fully-visible",
        slideNextClass: "swiper-slide-next",
        slidePrevClass: "swiper-slide-prev",
        wrapperClass: "swiper-wrapper",
        lazyPreloaderClass: "swiper-lazy-preloader",
        lazyPreloadPrevNext: 0,
        runCallbacksOnInit: !0,
        _emitClasses: !1,
      };
      function j(e, t) {
        return function (n) {
          void 0 === n && (n = {});
          const i = Object.keys(n)[0],
            a = n[i];
          "object" == typeof a && null !== a
            ? (!0 === e[i] && (e[i] = { enabled: !0 }),
              "navigation" === i &&
                e[i] &&
                e[i].enabled &&
                !e[i].prevEl &&
                !e[i].nextEl &&
                (e[i].auto = !0),
              ["pagination", "scrollbar"].indexOf(i) >= 0 &&
                e[i] &&
                e[i].enabled &&
                !e[i].el &&
                (e[i].auto = !0),
              i in e && "enabled" in a
                ? ("object" != typeof e[i] ||
                    "enabled" in e[i] ||
                    (e[i].enabled = !0),
                  e[i] || (e[i] = { enabled: !1 }),
                  (0, r.u)(t, n))
                : (0, r.u)(t, n))
            : (0, r.u)(t, n);
        };
      }
      const D = {
          eventsEmitter: u,
          update: g,
          translate: y,
          transition: {
            setTransition: function (e, t) {
              const n = this;
              (n.params.cssMode ||
                ((n.wrapperEl.style.transitionDuration = `${e}ms`),
                (n.wrapperEl.style.transitionDelay = 0 === e ? "0ms" : "")),
                n.emit("setTransition", e, t));
            },
            transitionStart: function (e, t) {
              void 0 === e && (e = !0);
              const n = this,
                { params: i } = n;
              i.cssMode ||
                (i.autoHeight && n.updateAutoHeight(),
                w({ swiper: n, runCallbacks: e, direction: t, step: "Start" }));
            },
            transitionEnd: function (e, t) {
              void 0 === e && (e = !0);
              const n = this,
                { params: i } = n;
              ((n.animating = !1),
                i.cssMode ||
                  (n.setTransition(0),
                  w({
                    swiper: n,
                    runCallbacks: e,
                    direction: t,
                    step: "End",
                  })));
            },
          },
          slide: b,
          loop: E,
          grabCursor: {
            setGrabCursor: function (e) {
              const t = this;
              if (
                !t.params.simulateTouch ||
                (t.params.watchOverflow && t.isLocked) ||
                t.params.cssMode
              )
                return;
              const n =
                "container" === t.params.touchEventsTarget ? t.el : t.wrapperEl;
              (t.isElement && (t.__preventObserver__ = !0),
                (n.style.cursor = "move"),
                (n.style.cursor = e ? "grabbing" : "grab"),
                t.isElement &&
                  requestAnimationFrame(() => {
                    t.__preventObserver__ = !1;
                  }));
            },
            unsetGrabCursor: function () {
              const e = this;
              (e.params.watchOverflow && e.isLocked) ||
                e.params.cssMode ||
                (e.isElement && (e.__preventObserver__ = !0),
                (e[
                  "container" === e.params.touchEventsTarget
                    ? "el"
                    : "wrapperEl"
                ].style.cursor = ""),
                e.isElement &&
                  requestAnimationFrame(() => {
                    e.__preventObserver__ = !1;
                  }));
            },
          },
          events: {
            attachEvents: function () {
              const e = this,
                { params: t } = e;
              ((e.onTouchStart = x.bind(e)),
                (e.onTouchMove = T.bind(e)),
                (e.onTouchEnd = L.bind(e)),
                (e.onDocumentTouchStart = A.bind(e)),
                t.cssMode && (e.onScroll = k.bind(e)),
                (e.onClick = M.bind(e)),
                (e.onLoad = _.bind(e)),
                P(e, "on"));
            },
            detachEvents: function () {
              P(this, "off");
            },
          },
          breakpoints: {
            setBreakpoint: function () {
              const e = this,
                { realIndex: t, initialized: n, params: i, el: a } = e,
                o = i.breakpoints;
              if (!o || (o && 0 === Object.keys(o).length)) return;
              const s = e.getBreakpoint(o, e.params.breakpointsBase, e.el);
              if (!s || e.currentBreakpoint === s) return;
              const l = (s in o ? o[s] : void 0) || e.originalParams,
                c = O(e, i),
                d = O(e, l),
                u = e.params.grabCursor,
                p = l.grabCursor,
                f = i.enabled;
              (c && !d
                ? (a.classList.remove(
                    `${i.containerModifierClass}grid`,
                    `${i.containerModifierClass}grid-column`,
                  ),
                  e.emitContainerClasses())
                : !c &&
                  d &&
                  (a.classList.add(`${i.containerModifierClass}grid`),
                  ((l.grid.fill && "column" === l.grid.fill) ||
                    (!l.grid.fill && "column" === i.grid.fill)) &&
                    a.classList.add(`${i.containerModifierClass}grid-column`),
                  e.emitContainerClasses()),
                u && !p ? e.unsetGrabCursor() : !u && p && e.setGrabCursor(),
                ["navigation", "pagination", "scrollbar"].forEach((t) => {
                  if (void 0 === l[t]) return;
                  const n = i[t] && i[t].enabled,
                    r = l[t] && l[t].enabled;
                  (n && !r && e[t].disable(), !n && r && e[t].enable());
                }));
              const h = l.direction && l.direction !== i.direction,
                m = i.loop && (l.slidesPerView !== i.slidesPerView || h),
                v = i.loop;
              (h && n && e.changeDirection(), (0, r.u)(e.params, l));
              const g = e.params.enabled,
                y = e.params.loop;
              (Object.assign(e, {
                allowTouchMove: e.params.allowTouchMove,
                allowSlideNext: e.params.allowSlideNext,
                allowSlidePrev: e.params.allowSlidePrev,
              }),
                f && !g ? e.disable() : !f && g && e.enable(),
                (e.currentBreakpoint = s),
                e.emit("_beforeBreakpoint", l),
                n &&
                  (m
                    ? (e.loopDestroy(), e.loopCreate(t), e.updateSlides())
                    : !v && y
                      ? (e.loopCreate(t), e.updateSlides())
                      : v && !y && e.loopDestroy()),
                e.emit("breakpoint", l));
            },
            getBreakpoint: function (e, t, n) {
              if (
                (void 0 === t && (t = "window"),
                !e || ("container" === t && !n))
              )
                return;
              let r = !1;
              const a = (0, i.a)(),
                o = "window" === t ? a.innerHeight : n.clientHeight,
                s = Object.keys(e).map((e) => {
                  if ("string" == typeof e && 0 === e.indexOf("@")) {
                    const t = parseFloat(e.substr(1));
                    return { value: o * t, point: e };
                  }
                  return { value: e, point: e };
                });
              s.sort((e, t) => parseInt(e.value, 10) - parseInt(t.value, 10));
              for (let e = 0; e < s.length; e += 1) {
                const { point: i, value: o } = s[e];
                "window" === t
                  ? a.matchMedia(`(min-width: ${o}px)`).matches && (r = i)
                  : o <= n.clientWidth && (r = i);
              }
              return r || "max";
            },
          },
          checkOverflow: {
            checkOverflow: function () {
              const e = this,
                { isLocked: t, params: n } = e,
                { slidesOffsetBefore: i } = n;
              if (i) {
                const t = e.slides.length - 1,
                  n = e.slidesGrid[t] + e.slidesSizesGrid[t] + 2 * i;
                e.isLocked = e.size > n;
              } else e.isLocked = 1 === e.snapGrid.length;
              (!0 === n.allowSlideNext && (e.allowSlideNext = !e.isLocked),
                !0 === n.allowSlidePrev && (e.allowSlidePrev = !e.isLocked),
                t && t !== e.isLocked && (e.isEnd = !1),
                t !== e.isLocked && e.emit(e.isLocked ? "lock" : "unlock"));
            },
          },
          classes: {
            addClasses: function () {
              const e = this,
                { classNames: t, params: n, rtl: i, el: r, device: a } = e,
                o = (function (e, t) {
                  const n = [];
                  return (
                    e.forEach((e) => {
                      "object" == typeof e
                        ? Object.keys(e).forEach((i) => {
                            e[i] && n.push(t + i);
                          })
                        : "string" == typeof e && n.push(t + e);
                    }),
                    n
                  );
                })(
                  [
                    "initialized",
                    n.direction,
                    { "free-mode": e.params.freeMode && n.freeMode.enabled },
                    { autoheight: n.autoHeight },
                    { rtl: i },
                    { grid: n.grid && n.grid.rows > 1 },
                    {
                      "grid-column":
                        n.grid && n.grid.rows > 1 && "column" === n.grid.fill,
                    },
                    { android: a.android },
                    { ios: a.ios },
                    { "css-mode": n.cssMode },
                    { centered: n.cssMode && n.centeredSlides },
                    { "watch-progress": n.watchSlidesProgress },
                  ],
                  n.containerModifierClass,
                );
              (t.push(...o), r.classList.add(...t), e.emitContainerClasses());
            },
            removeClasses: function () {
              const { el: e, classNames: t } = this;
              e &&
                "string" != typeof e &&
                (e.classList.remove(...t), this.emitContainerClasses());
            },
          },
        },
        q = {};
      class z {
        constructor() {
          let e, t;
          for (var n = arguments.length, a = new Array(n), o = 0; o < n; o++)
            a[o] = arguments[o];
          (1 === a.length &&
          a[0].constructor &&
          "Object" === Object.prototype.toString.call(a[0]).slice(8, -1)
            ? (t = a[0])
            : ([e, t] = a),
            t || (t = {}),
            (t = (0, r.u)({}, t)),
            e && !t.el && (t.el = e));
          const s = (0, i.g)();
          if (
            t.el &&
            "string" == typeof t.el &&
            s.querySelectorAll(t.el).length > 1
          ) {
            const e = [];
            return (
              s.querySelectorAll(t.el).forEach((n) => {
                const i = (0, r.u)({}, t, { el: n });
                e.push(new z(i));
              }),
              e
            );
          }
          const u = this;
          ((u.__swiper__ = !0),
            (u.support = l()),
            (u.device = c({ userAgent: t.userAgent })),
            (u.browser = d()),
            (u.eventsListeners = {}),
            (u.eventsAnyListeners = []),
            (u.modules = [...u.__modules__]),
            t.modules &&
              Array.isArray(t.modules) &&
              u.modules.push(...t.modules));
          const p = {};
          u.modules.forEach((e) => {
            e({
              params: t,
              swiper: u,
              extendParams: j(t, p),
              on: u.on.bind(u),
              once: u.once.bind(u),
              off: u.off.bind(u),
              emit: u.emit.bind(u),
            });
          });
          const f = (0, r.u)({}, I, p);
          return (
            (u.params = (0, r.u)({}, f, q, t)),
            (u.originalParams = (0, r.u)({}, u.params)),
            (u.passedParams = (0, r.u)({}, t)),
            u.params &&
              u.params.on &&
              Object.keys(u.params.on).forEach((e) => {
                u.on(e, u.params.on[e]);
              }),
            u.params && u.params.onAny && u.onAny(u.params.onAny),
            Object.assign(u, {
              enabled: u.params.enabled,
              el: e,
              classNames: [],
              slides: [],
              slidesGrid: [],
              snapGrid: [],
              slidesSizesGrid: [],
              isHorizontal: () => "horizontal" === u.params.direction,
              isVertical: () => "vertical" === u.params.direction,
              activeIndex: 0,
              realIndex: 0,
              isBeginning: !0,
              isEnd: !1,
              translate: 0,
              previousTranslate: 0,
              progress: 0,
              velocity: 0,
              animating: !1,
              cssOverflowAdjustment() {
                return Math.trunc(this.translate / 2 ** 23) * 2 ** 23;
              },
              allowSlideNext: u.params.allowSlideNext,
              allowSlidePrev: u.params.allowSlidePrev,
              touchEventsData: {
                isTouched: void 0,
                isMoved: void 0,
                allowTouchCallbacks: void 0,
                touchStartTime: void 0,
                isScrolling: void 0,
                currentTranslate: void 0,
                startTranslate: void 0,
                allowThresholdMove: void 0,
                focusableElements: u.params.focusableElements,
                lastClickTime: 0,
                clickTimeout: void 0,
                velocities: [],
                allowMomentumBounce: void 0,
                startMoving: void 0,
                pointerId: null,
                touchId: null,
              },
              allowClick: !0,
              allowTouchMove: u.params.allowTouchMove,
              touches: {
                startX: 0,
                startY: 0,
                currentX: 0,
                currentY: 0,
                diff: 0,
              },
              imagesToLoad: [],
              imagesLoaded: 0,
            }),
            u.emit("_swiper"),
            u.params.init && u.init(),
            u
          );
        }
        getDirectionLabel(e) {
          return this.isHorizontal()
            ? e
            : {
                width: "height",
                "margin-top": "margin-left",
                "margin-bottom ": "margin-right",
                "margin-left": "margin-top",
                "margin-right": "margin-bottom",
                "padding-left": "padding-top",
                "padding-right": "padding-bottom",
                marginRight: "marginBottom",
              }[e];
        }
        getSlideIndex(e) {
          const { slidesEl: t, params: n } = this,
            i = (0, r.e)(t, `.${n.slideClass}, swiper-slide`),
            a = (0, r.h)(i[0]);
          return (0, r.h)(e) - a;
        }
        getSlideIndexByData(e) {
          return this.getSlideIndex(
            this.slides.filter(
              (t) => 1 * t.getAttribute("data-swiper-slide-index") === e,
            )[0],
          );
        }
        recalcSlides() {
          const { slidesEl: e, params: t } = this;
          this.slides = (0, r.e)(e, `.${t.slideClass}, swiper-slide`);
        }
        enable() {
          const e = this;
          e.enabled ||
            ((e.enabled = !0),
            e.params.grabCursor && e.setGrabCursor(),
            e.emit("enable"));
        }
        disable() {
          const e = this;
          e.enabled &&
            ((e.enabled = !1),
            e.params.grabCursor && e.unsetGrabCursor(),
            e.emit("disable"));
        }
        setProgress(e, t) {
          const n = this;
          e = Math.min(Math.max(e, 0), 1);
          const i = n.minTranslate(),
            r = (n.maxTranslate() - i) * e + i;
          (n.translateTo(r, void 0 === t ? 0 : t),
            n.updateActiveIndex(),
            n.updateSlidesClasses());
        }
        emitContainerClasses() {
          const e = this;
          if (!e.params._emitClasses || !e.el) return;
          const t = e.el.className
            .split(" ")
            .filter(
              (t) =>
                0 === t.indexOf("swiper") ||
                0 === t.indexOf(e.params.containerModifierClass),
            );
          e.emit("_containerClasses", t.join(" "));
        }
        getSlideClasses(e) {
          const t = this;
          return t.destroyed
            ? ""
            : e.className
                .split(" ")
                .filter(
                  (e) =>
                    0 === e.indexOf("swiper-slide") ||
                    0 === e.indexOf(t.params.slideClass),
                )
                .join(" ");
        }
        emitSlidesClasses() {
          const e = this;
          if (!e.params._emitClasses || !e.el) return;
          const t = [];
          (e.slides.forEach((n) => {
            const i = e.getSlideClasses(n);
            (t.push({ slideEl: n, classNames: i }),
              e.emit("_slideClass", n, i));
          }),
            e.emit("_slideClasses", t));
        }
        slidesPerViewDynamic(e, t) {
          (void 0 === e && (e = "current"), void 0 === t && (t = !1));
          const {
            params: n,
            slides: i,
            slidesGrid: r,
            slidesSizesGrid: a,
            size: o,
            activeIndex: s,
          } = this;
          let l = 1;
          if ("number" == typeof n.slidesPerView) return n.slidesPerView;
          if (n.centeredSlides) {
            let e,
              t = i[s] ? Math.ceil(i[s].swiperSlideSize) : 0;
            for (let n = s + 1; n < i.length; n += 1)
              i[n] &&
                !e &&
                ((t += Math.ceil(i[n].swiperSlideSize)),
                (l += 1),
                t > o && (e = !0));
            for (let n = s - 1; n >= 0; n -= 1)
              i[n] &&
                !e &&
                ((t += i[n].swiperSlideSize), (l += 1), t > o && (e = !0));
          } else if ("current" === e)
            for (let e = s + 1; e < i.length; e += 1) {
              (t ? r[e] + a[e] - r[s] < o : r[e] - r[s] < o) && (l += 1);
            }
          else
            for (let e = s - 1; e >= 0; e -= 1) {
              r[s] - r[e] < o && (l += 1);
            }
          return l;
        }
        update() {
          const e = this;
          if (!e || e.destroyed) return;
          const { snapGrid: t, params: n } = e;
          function i() {
            const t = e.rtlTranslate ? -1 * e.translate : e.translate,
              n = Math.min(Math.max(t, e.maxTranslate()), e.minTranslate());
            (e.setTranslate(n), e.updateActiveIndex(), e.updateSlidesClasses());
          }
          let r;
          if (
            (n.breakpoints && e.setBreakpoint(),
            [...e.el.querySelectorAll('[loading="lazy"]')].forEach((t) => {
              t.complete && h(e, t);
            }),
            e.updateSize(),
            e.updateSlides(),
            e.updateProgress(),
            e.updateSlidesClasses(),
            n.freeMode && n.freeMode.enabled && !n.cssMode)
          )
            (i(), n.autoHeight && e.updateAutoHeight());
          else {
            if (
              ("auto" === n.slidesPerView || n.slidesPerView > 1) &&
              e.isEnd &&
              !n.centeredSlides
            ) {
              const t =
                e.virtual && n.virtual.enabled ? e.virtual.slides : e.slides;
              r = e.slideTo(t.length - 1, 0, !1, !0);
            } else r = e.slideTo(e.activeIndex, 0, !1, !0);
            r || i();
          }
          (n.watchOverflow && t !== e.snapGrid && e.checkOverflow(),
            e.emit("update"));
        }
        changeDirection(e, t) {
          void 0 === t && (t = !0);
          const n = this,
            i = n.params.direction;
          return (
            e || (e = "horizontal" === i ? "vertical" : "horizontal"),
            e === i ||
              ("horizontal" !== e && "vertical" !== e) ||
              (n.el.classList.remove(`${n.params.containerModifierClass}${i}`),
              n.el.classList.add(`${n.params.containerModifierClass}${e}`),
              n.emitContainerClasses(),
              (n.params.direction = e),
              n.slides.forEach((t) => {
                "vertical" === e ? (t.style.width = "") : (t.style.height = "");
              }),
              n.emit("changeDirection"),
              t && n.update()),
            n
          );
        }
        changeLanguageDirection(e) {
          const t = this;
          (t.rtl && "rtl" === e) ||
            (!t.rtl && "ltr" === e) ||
            ((t.rtl = "rtl" === e),
            (t.rtlTranslate = "horizontal" === t.params.direction && t.rtl),
            t.rtl
              ? (t.el.classList.add(`${t.params.containerModifierClass}rtl`),
                (t.el.dir = "rtl"))
              : (t.el.classList.remove(`${t.params.containerModifierClass}rtl`),
                (t.el.dir = "ltr")),
            t.update());
        }
        mount(e) {
          const t = this;
          if (t.mounted) return !0;
          let n = e || t.params.el;
          if (("string" == typeof n && (n = document.querySelector(n)), !n))
            return !1;
          ((n.swiper = t),
            n.parentNode &&
              n.parentNode.host &&
              n.parentNode.host.nodeName ===
                t.params.swiperElementNodeName.toUpperCase() &&
              (t.isElement = !0));
          const i = () =>
            `.${(t.params.wrapperClass || "").trim().split(" ").join(".")}`;
          let a = (() => {
            if (n && n.shadowRoot && n.shadowRoot.querySelector) {
              return n.shadowRoot.querySelector(i());
            }
            return (0, r.e)(n, i())[0];
          })();
          return (
            !a &&
              t.params.createElements &&
              ((a = (0, r.c)("div", t.params.wrapperClass)),
              n.append(a),
              (0, r.e)(n, `.${t.params.slideClass}`).forEach((e) => {
                a.append(e);
              })),
            Object.assign(t, {
              el: n,
              wrapperEl: a,
              slidesEl:
                t.isElement && !n.parentNode.host.slideSlots
                  ? n.parentNode.host
                  : a,
              hostEl: t.isElement ? n.parentNode.host : n,
              mounted: !0,
              rtl:
                "rtl" === n.dir.toLowerCase() ||
                "rtl" === (0, r.o)(n, "direction"),
              rtlTranslate:
                "horizontal" === t.params.direction &&
                ("rtl" === n.dir.toLowerCase() ||
                  "rtl" === (0, r.o)(n, "direction")),
              wrongRTL: "-webkit-box" === (0, r.o)(a, "display"),
            }),
            !0
          );
        }
        init(e) {
          const t = this;
          if (t.initialized) return t;
          if (!1 === t.mount(e)) return t;
          (t.emit("beforeInit"),
            t.params.breakpoints && t.setBreakpoint(),
            t.addClasses(),
            t.updateSize(),
            t.updateSlides(),
            t.params.watchOverflow && t.checkOverflow(),
            t.params.grabCursor && t.enabled && t.setGrabCursor(),
            t.params.loop && t.virtual && t.params.virtual.enabled
              ? t.slideTo(
                  t.params.initialSlide + t.virtual.slidesBefore,
                  0,
                  t.params.runCallbacksOnInit,
                  !1,
                  !0,
                )
              : t.slideTo(
                  t.params.initialSlide,
                  0,
                  t.params.runCallbacksOnInit,
                  !1,
                  !0,
                ),
            t.params.loop && t.loopCreate(),
            t.attachEvents());
          const n = [...t.el.querySelectorAll('[loading="lazy"]')];
          return (
            t.isElement &&
              n.push(...t.hostEl.querySelectorAll('[loading="lazy"]')),
            n.forEach((e) => {
              e.complete
                ? h(t, e)
                : e.addEventListener("load", (e) => {
                    h(t, e.target);
                  });
            }),
            v(t),
            (t.initialized = !0),
            v(t),
            t.emit("init"),
            t.emit("afterInit"),
            t
          );
        }
        destroy(e, t) {
          (void 0 === e && (e = !0), void 0 === t && (t = !0));
          const n = this,
            { params: i, el: a, wrapperEl: o, slides: s } = n;
          return (
            void 0 === n.params ||
              n.destroyed ||
              (n.emit("beforeDestroy"),
              (n.initialized = !1),
              n.detachEvents(),
              i.loop && n.loopDestroy(),
              t &&
                (n.removeClasses(),
                a && "string" != typeof a && a.removeAttribute("style"),
                o && o.removeAttribute("style"),
                s &&
                  s.length &&
                  s.forEach((e) => {
                    (e.classList.remove(
                      i.slideVisibleClass,
                      i.slideFullyVisibleClass,
                      i.slideActiveClass,
                      i.slideNextClass,
                      i.slidePrevClass,
                    ),
                      e.removeAttribute("style"),
                      e.removeAttribute("data-swiper-slide-index"));
                  })),
              n.emit("destroy"),
              Object.keys(n.eventsListeners).forEach((e) => {
                n.off(e);
              }),
              !1 !== e &&
                (n.el && "string" != typeof n.el && (n.el.swiper = null),
                (0, r.v)(n)),
              (n.destroyed = !0)),
            null
          );
        }
        static extendDefaults(e) {
          (0, r.u)(q, e);
        }
        static get extendedDefaults() {
          return q;
        }
        static get defaults() {
          return I;
        }
        static installModule(e) {
          z.prototype.__modules__ || (z.prototype.__modules__ = []);
          const t = z.prototype.__modules__;
          "function" == typeof e && t.indexOf(e) < 0 && t.push(e);
        }
        static use(e) {
          return Array.isArray(e)
            ? (e.forEach((e) => z.installModule(e)), z)
            : (z.installModule(e), z);
        }
      }
      (Object.keys(D).forEach((e) => {
        Object.keys(D[e]).forEach((t) => {
          z.prototype[t] = D[e][t];
        });
      }),
        z.use([
          function (e) {
            let { swiper: t, on: n, emit: r } = e;
            const a = (0, i.a)();
            let o = null,
              s = null;
            const l = () => {
                t &&
                  !t.destroyed &&
                  t.initialized &&
                  (r("beforeResize"), r("resize"));
              },
              c = () => {
                t && !t.destroyed && t.initialized && r("orientationchange");
              };
            (n("init", () => {
              t.params.resizeObserver && void 0 !== a.ResizeObserver
                ? t &&
                  !t.destroyed &&
                  t.initialized &&
                  ((o = new ResizeObserver((e) => {
                    s = a.requestAnimationFrame(() => {
                      const { width: n, height: i } = t;
                      let r = n,
                        a = i;
                      (e.forEach((e) => {
                        let {
                          contentBoxSize: n,
                          contentRect: i,
                          target: o,
                        } = e;
                        (o && o !== t.el) ||
                          ((r = i ? i.width : (n[0] || n).inlineSize),
                          (a = i ? i.height : (n[0] || n).blockSize));
                      }),
                        (r === n && a === i) || l());
                    });
                  })),
                  o.observe(t.el))
                : (a.addEventListener("resize", l),
                  a.addEventListener("orientationchange", c));
            }),
              n("destroy", () => {
                (s && a.cancelAnimationFrame(s),
                  o && o.unobserve && t.el && (o.unobserve(t.el), (o = null)),
                  a.removeEventListener("resize", l),
                  a.removeEventListener("orientationchange", c));
              }));
          },
          function (e) {
            let { swiper: t, extendParams: n, on: a, emit: o } = e;
            const s = [],
              l = (0, i.a)(),
              c = function (e, n) {
                void 0 === n && (n = {});
                const i = new (l.MutationObserver || l.WebkitMutationObserver)(
                  (e) => {
                    if (t.__preventObserver__) return;
                    if (1 === e.length) return void o("observerUpdate", e[0]);
                    const n = function () {
                      o("observerUpdate", e[0]);
                    };
                    l.requestAnimationFrame
                      ? l.requestAnimationFrame(n)
                      : l.setTimeout(n, 0);
                  },
                );
                (i.observe(e, {
                  attributes: void 0 === n.attributes || n.attributes,
                  childList: void 0 === n.childList || n.childList,
                  characterData: void 0 === n.characterData || n.characterData,
                }),
                  s.push(i));
              };
            (n({ observer: !1, observeParents: !1, observeSlideChildren: !1 }),
              a("init", () => {
                if (t.params.observer) {
                  if (t.params.observeParents) {
                    const e = (0, r.a)(t.hostEl);
                    for (let t = 0; t < e.length; t += 1) c(e[t]);
                  }
                  (c(t.hostEl, { childList: t.params.observeSlideChildren }),
                    c(t.wrapperEl, { attributes: !1 }));
                }
              }),
              a("destroy", () => {
                (s.forEach((e) => {
                  e.disconnect();
                }),
                  s.splice(0, s.length));
              }));
          },
        ]));
    },
    51646: (e, t, n) => {
      "use strict";
      Object.defineProperty(t, "__esModule", { value: !0 });
      var i = n(14274);
      document.querySelector(".l-main.-caseStudy") &&
        document.querySelectorAll(".js-multiSection").forEach(function (e) {
          var t = e.querySelectorAll(".js-targetSection"),
            n = e.querySelectorAll(".-sidebar a[href]"),
            r = document.documentElement;
          window.addEventListener("scroll", function () {
            var a,
              o,
              s = (window.pageYOffset || r.scrollTop) - (r.clientTop || 0);
            (t.forEach(function (e) {
              (0, i.getOffset)(e).top < s + 300 && (o = e.getAttribute("id"));
            }),
              o &&
                (n.forEach(function (e) {
                  e.classList.remove("-active");
                }),
                null === (a = e.querySelector('[href="#'.concat(o, '"]'))) ||
                  void 0 === a ||
                  a.classList.add("-active")));
          });
        });
    },
    51909: (e, t, n) => {
      "use strict";
      n.r(t);
    },
    53653: (e, t, n) => {
      "use strict";
      Object.defineProperty(t, "__esModule", { value: !0 });
      (0, n(14274).isTabletRes)() ||
        (function () {
          var e = document.querySelector(".c-spotlightSec");
          if (e) {
            var t = e.querySelectorAll(".c-card");
            (t.forEach(function (e) {
              var t = e.querySelector(".c-video"),
                n = e.querySelector(".c-card_handleArea");
              if (t) {
                var i = t.querySelector("source");
                (i && (i.src = (null == i ? void 0 : i.dataset.src) || ""),
                  t.load());
                (null == n ||
                  n.addEventListener("mouseenter", function () {
                    t.readyState >= t.HAVE_FUTURE_DATA &&
                      (e.classList.add("-active"),
                      setTimeout(function () {
                        t.play();
                      }, 100));
                  }),
                  null == n ||
                    n.addEventListener("mouseout", function () {
                      (e.classList.remove("-active"),
                        setTimeout(function () {
                          (t.pause(), (t.currentTime = 0));
                        }, 300));
                    }));
              }
            }),
              (ondragend = function () {
                t.forEach(function (e) {
                  e.classList.remove("-active");
                });
              }));
          }
        })();
    },
    53684: (e, t, n) => {
      "use strict";
      (n.r(t), n.d(t, { default: () => i }));
      const i = class {
        constructor() {
          this.DEFAULT_CONFIG = { expires: "1d", path: "; path=/" };
        }
        config(e) {
          (e.expires && (this.DEFAULT_CONFIG.expires = e.expires),
            "" === e.path
              ? (this.DEFAULT_CONFIG.path = "")
              : (this.DEFAULT_CONFIG.path = "; path=" + e.path));
        }
        get(e) {
          let t =
            decodeURIComponent(
              document.cookie.replace(
                new RegExp(
                  "(?:(?:^|.*;)\\s*" +
                    encodeURIComponent(e).replace(/[\-\.\+\*]/g, "\\$&") +
                    "\\s*\\=\\s*([^;]*).*$)|^.*$",
                ),
                "$1",
              ),
            ) || null;
          if (t && t.startsWith("{") && t.endsWith("}"))
            try {
              t = JSON.parse(t);
            } catch (e) {
              return t;
            }
          return t;
        }
        set(e, t, n = {}) {
          if (!e) throw new Error("cookie name is not find in first argument");
          if (/^(?:expires|max\-age|path|domain|secure)$/i.test(e))
            throw new Error(
              "cookie key name illegality ,Cannot be set to ['expires','max-age','path','domain','secure']\tcurrent key name: " +
                e,
            );
          t && t.constructor === Object && (t = JSON.stringify(t));
          let i = "; max-age=86400",
            r = n.expires || this.DEFAULT_CONFIG.expires;
          if (r)
            switch (r.constructor) {
              case Number:
                i =
                  r === 1 / 0 || -1 === r
                    ? "; expires=Fri, 31 Dec 9999 23:59:59 GMT"
                    : "; max-age=" + r;
                break;
              case String:
                if (/^(?:\d{1,}(y|m|d|h|min|s))$/i.test(r)) {
                  let e = r.replace(/^(\d{1,})(?:y|m|d|h|min|s)$/i, "$1");
                  switch (
                    r
                      .replace(/^(?:\d{1,})(y|m|d|h|min|s)$/i, "$1")
                      .toLowerCase()
                  ) {
                    case "m":
                      i = "; max-age=" + 2592e3 * +e;
                      break;
                    case "d":
                      i = "; max-age=" + 86400 * +e;
                      break;
                    case "h":
                      i = "; max-age=" + 3600 * +e;
                      break;
                    case "min":
                      i = "; max-age=" + 60 * +e;
                      break;
                    case "s":
                      i = "; max-age=" + e;
                      break;
                    case "y":
                      i = "; max-age=" + 31104e3 * +e;
                  }
                } else i = "; expires=" + r;
                break;
              case Date:
                i = "; expires=" + r.toUTCString();
            }
          return (
            (document.cookie =
              encodeURIComponent(e) +
              "=" +
              encodeURIComponent(t) +
              i +
              (n.domain ? "; domain=" + n.domain : "") +
              (n.path ? "; path=" + n.path : this.DEFAULT_CONFIG.path) +
              (n.secure ? "; secure" : "")),
            this
          );
        }
        remove(e, t = {}) {
          return (
            !(!e || !this.isKey(e)) &&
            ((document.cookie =
              encodeURIComponent(e) +
              "=; expires=Thu, 01 Jan 1970 00:00:00 GMT" +
              (t.domain ? "; domain=" + t.domain : "") +
              (t.path ? "; path=" + t.path : this.DEFAULT_CONFIG.path)),
            this)
          );
        }
        isKey(e) {
          return new RegExp(
            "(?:^|;\\s*)" +
              encodeURIComponent(e).replace(/[\-\.\+\*]/g, "\\$&") +
              "\\s*\\=",
          ).test(document.cookie);
        }
        keys() {
          if (!document.cookie) return [];
          for (
            var e = document.cookie
                .replace(
                  /((?:^|\s*;)[^\=]+)(?=;|$)|^\s*|\s*(?:\=[^;]*)?(?:\1|$)/g,
                  "",
                )
                .split(/\s*(?:\=[^;]*)?;\s*/),
              t = 0;
            t < e.length;
            t++
          )
            e[t] = decodeURIComponent(e[t]);
          return e;
        }
      };
    },
    57315: function (e, t, n) {
      "use strict";
      var i =
        (this && this.__importDefault) ||
        function (e) {
          return e && e.__esModule ? e : { default: e };
        };
      Object.defineProperty(t, "__esModule", { value: !0 });
      var r = i(n(53684)),
        a = n(14274);
      document.querySelector(".l-main.-homepage") &&
        ((function () {
          var e = document.querySelector(".c-heroSec");
          if (e) {
            var t = document.querySelector("html"),
              n = document.querySelector("html"),
              i = document.querySelector(".l-header"),
              o = e.querySelector(".c-heroSec_video .-intro"),
              s = e.querySelector(".c-heroSec_video .-loop"),
              l = e.querySelector(".t-title"),
              c = null == o ? void 0 : o.querySelectorAll("source"),
              d = null == s ? void 0 : s.querySelectorAll("source"),
              u = new r.default(),
              p = 4e3,
              f = 0;
            if (
              ((0, a.isTabletRes)() ||
                (0, a.wrapNewLines)(".c-heroSec .t-text"),
              l &&
                (l.innerHTML = l.innerHTML.replace(
                  /(^|<\/?[^>]+>|\s+)([^\s<]+)/g,
                  '$1<div class="word">$2</div>',
                )),
              t && n && o && c && c.length > 0 && s && d && d.length > 0)
            ) {
              (Object.defineProperty(HTMLMediaElement.prototype, "playing", {
                get: function () {
                  return !!(
                    this.currentTime > 0 &&
                    !this.paused &&
                    !this.ended &&
                    this.readyState > 2
                  );
                },
              }),
                c.forEach(function (e) {
                  e.src = (null == e ? void 0 : e.dataset.src) || "";
                }),
                o.load(),
                o
                  .play()
                  .then(function () {})
                  .catch(function (t) {
                    "NotAllowedError" === t.name &&
                      e.classList.add("-lowBatteryMode");
                  }),
                u.get("oneDay")
                  ? (t.classList.add(
                      "-heroAnimationShort",
                      "-init",
                      "-scrollLock",
                    ),
                    (p = 1500))
                  : (t.classList.add("-heroAnimation", "-init", "-scrollLock"),
                    u.set("oneDay", { expires: "1d" })));
              var h = setInterval(function () {
                (f < 15
                  ? o.readyState >= 3 &&
                    (t.classList.remove("-scrollLock"),
                    o.classList.add("-animated"),
                    null == t || t.classList.remove("-init"),
                    setTimeout(function () {
                      (null == i || i.classList.remove("-animationHidden"),
                        d.forEach(function (e) {
                          e.src = (null == e ? void 0 : e.dataset.src) || "";
                        }),
                        s.load());
                    }, p),
                    setTimeout(function () {
                      (d.forEach(function (e) {
                        e.src = (null == e ? void 0 : e.dataset.src) || "";
                      }),
                        s.play(),
                        null == t || t.classList.add("-loop"));
                    }, 6e3),
                    clearInterval(h))
                  : (e.classList.add("-lowBatteryMode"),
                    t.classList.remove("-scrollLock"),
                    o.classList.add("-animated"),
                    null == t || t.classList.remove("-init"),
                    null == i || i.classList.remove("-animationHidden"),
                    clearInterval(h)),
                  f++);
              }, 100);
            }
          }
        })(),
        (function () {
          var e = document.querySelector(".js-titleList");
          if (e) {
            var t,
              n = e.querySelectorAll(".js-title"),
              i = 0,
              r = function () {
                (n[i].classList.remove("-active"),
                  ++i >= n.length && (i = 0),
                  n[i].classList.add("-active"));
              };
            new IntersectionObserver(function (e) {
              e[0].isIntersecting
                ? (t = setInterval(r, 3e3))
                : clearInterval(t);
            }).observe(e);
          }
        })());
    },
    60016: () => {
      "use strict";
      var e, t;
      ((e = document.querySelectorAll(".js-numberSec")),
        (t = 0),
        window.addEventListener("scroll", function () {
          e.forEach(function (e) {
            e.classList.contains("-animated") &&
              e.querySelectorAll(".js-number span").forEach(function (e) {
                e.classList.contains("-counted") ||
                  1 == t ||
                  setTimeout(function () {
                    !(function (e) {
                      var n,
                        i = parseInt(e.dataset.value || "0"),
                        r = 0;
                      ((t = 1),
                        (n = i > 100 ? 30 : 150),
                        (r = i > 100 ? i - 40 : i > 10 ? i - 4 : i - 1),
                        (e.innerHTML = r.toString()));
                      var a = setInterval(function () {
                        ((e.innerHTML = r
                          .toString()
                          .replace(/\B(?=(\d{3})+(?!\d))/g, " ")),
                          (r += 1) > i &&
                            (clearInterval(a),
                            e.classList.add("-counted"),
                            (t = 0)));
                      }, n);
                    })(e);
                  }, 100);
              });
          });
        }),
        setTimeout(function () {
          var e = document.createEvent("Event");
          (e.initEvent("scroll", !1, !0), window.dispatchEvent(e));
        }, 200));
    },
    61528: function (e, t, n) {
      "use strict";
      var i =
        (this && this.__importDefault) ||
        function (e) {
          return e && e.__esModule ? e : { default: e };
        };
      Object.defineProperty(t, "__esModule", { value: !0 });
      var r,
        a = i(n(14847));
      (r = document.querySelectorAll(
        ".c-caseSliderSec_swiper, .c-moreSec_swiper",
      )) &&
        r.forEach(function (e) {
          (0, a.default)({
            container: e,
            options: {
              slidesPerView: "auto",
              spaceBetween: 20,
              pagination: { type: "bullets" },
              breakpoints: { 991: { spaceBetween: 48 } },
            },
          });
        });
      var o;
      (o = document.querySelector(".c-casesSec_swiper")) &&
        (0, a.default)({
          container: o,
          options: {
            spaceBetween: 16,
            pagination: { type: "bullets" },
            navigation: {
              nextEl: ".c-casesSec_swiperNext",
              prevEl: ".c-casesSec_swiperPrev",
            },
            breakpoints: {
              991: { slidesPerView: 3, spaceBetween: 24 },
              1200: { slidesPerView: 3, spaceBetween: 40 },
            },
          },
        });
    },
    63013: (e, t, n) => {
      "use strict";
      Object.defineProperty(t, "__esModule", { value: !0 });
      var i = n(37092);
      !(function () {
        var e = document.querySelector(".js-readingTimeSource");
        if (e) {
          var t = document.querySelector(".js-readingTimeResult"),
            n = e.textContent || "";
          t && (t.innerHTML = (0, i.readingTime)(n, 200).minutes.toString());
        }
      })();
    },
    63482: (e, t, n) => {
      "use strict";
      n(5939);
    },
    64804: (e, t, n) => {
      "use strict";
      function i(e, t) {
        for (var n = 0; n < t.length; n++) {
          var i = t[n];
          ((i.enumerable = i.enumerable || !1),
            (i.configurable = !0),
            "value" in i && (i.writable = !0),
            Object.defineProperty(e, i.key, i));
        }
      }
      function r(e) {
        return (
          (function (e) {
            if (Array.isArray(e)) return a(e);
          })(e) ||
          (function (e) {
            if ("undefined" != typeof Symbol && Symbol.iterator in Object(e))
              return Array.from(e);
          })(e) ||
          (function (e, t) {
            if (e) {
              if ("string" == typeof e) return a(e, t);
              var n = Object.prototype.toString.call(e).slice(8, -1);
              return (
                "Object" === n && e.constructor && (n = e.constructor.name),
                "Map" === n || "Set" === n
                  ? Array.from(e)
                  : "Arguments" === n ||
                      /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                    ? a(e, t)
                    : void 0
              );
            }
          })(e) ||
          (function () {
            throw new TypeError(
              "Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
            );
          })()
        );
      }
      function a(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var n = 0, i = new Array(t); n < t; n++) i[n] = e[n];
        return i;
      }
      (n.r(t), n.d(t, { default: () => p }));
      var o,
        s,
        l,
        c,
        d,
        u =
          ((o = [
            "a[href]",
            "area[href]",
            'input:not([disabled]):not([type="hidden"]):not([aria-hidden])',
            "select:not([disabled]):not([aria-hidden])",
            "textarea:not([disabled]):not([aria-hidden])",
            "button:not([disabled]):not([aria-hidden])",
            "iframe",
            "object",
            "embed",
            "[contenteditable]",
            '[tabindex]:not([tabindex^="-"])',
          ]),
          (s = (function () {
            function e(t) {
              var n = t.targetModal,
                i = t.triggers,
                a = void 0 === i ? [] : i,
                o = t.onShow,
                s = void 0 === o ? function () {} : o,
                l = t.onClose,
                c = void 0 === l ? function () {} : l,
                d = t.openTrigger,
                u = void 0 === d ? "data-micromodal-trigger" : d,
                p = t.closeTrigger,
                f = void 0 === p ? "data-micromodal-close" : p,
                h = t.openClass,
                m = void 0 === h ? "is-open" : h,
                v = t.disableScroll,
                g = void 0 !== v && v,
                y = t.disableFocus,
                w = void 0 !== y && y,
                b = t.awaitCloseAnimation,
                E = void 0 !== b && b,
                S = t.awaitOpenAnimation,
                x = void 0 !== S && S,
                T = t.debugMode,
                L = void 0 !== T && T;
              (!(function (e, t) {
                if (!(e instanceof t))
                  throw new TypeError("Cannot call a class as a function");
              })(this, e),
                (this.modal = document.getElementById(n)),
                (this.config = {
                  debugMode: L,
                  disableScroll: g,
                  openTrigger: u,
                  closeTrigger: f,
                  openClass: m,
                  onShow: s,
                  onClose: c,
                  awaitCloseAnimation: E,
                  awaitOpenAnimation: x,
                  disableFocus: w,
                }),
                a.length > 0 && this.registerTriggers.apply(this, r(a)),
                (this.onClick = this.onClick.bind(this)),
                (this.onKeydown = this.onKeydown.bind(this)));
            }
            var t, n;
            return (
              (t = e),
              (n = [
                {
                  key: "registerTriggers",
                  value: function () {
                    for (
                      var e = this,
                        t = arguments.length,
                        n = new Array(t),
                        i = 0;
                      i < t;
                      i++
                    )
                      n[i] = arguments[i];
                    n.filter(Boolean).forEach(function (t) {
                      t.addEventListener("click", function (t) {
                        return e.showModal(t);
                      });
                    });
                  },
                },
                {
                  key: "showModal",
                  value: function () {
                    var e = this,
                      t =
                        arguments.length > 0 && void 0 !== arguments[0]
                          ? arguments[0]
                          : null;
                    if (
                      ((this.activeElement = document.activeElement),
                      this.modal.setAttribute("aria-hidden", "false"),
                      this.modal.classList.add(this.config.openClass),
                      this.scrollBehaviour("disable"),
                      this.addEventListeners(),
                      this.config.awaitOpenAnimation)
                    ) {
                      this.modal.addEventListener(
                        "animationend",
                        function t() {
                          (e.modal.removeEventListener("animationend", t, !1),
                            e.setFocusToFirstNode());
                        },
                        !1,
                      );
                    } else this.setFocusToFirstNode();
                    this.config.onShow(this.modal, this.activeElement, t);
                  },
                },
                {
                  key: "closeModal",
                  value: function () {
                    var e =
                        arguments.length > 0 && void 0 !== arguments[0]
                          ? arguments[0]
                          : null,
                      t = this.modal;
                    if (
                      (this.modal.setAttribute("aria-hidden", "true"),
                      this.removeEventListeners(),
                      this.scrollBehaviour("enable"),
                      this.activeElement &&
                        this.activeElement.focus &&
                        this.activeElement.focus(),
                      this.config.onClose(this.modal, this.activeElement, e),
                      this.config.awaitCloseAnimation)
                    ) {
                      var n = this.config.openClass;
                      this.modal.addEventListener(
                        "animationend",
                        function e() {
                          (t.classList.remove(n),
                            t.removeEventListener("animationend", e, !1));
                        },
                        !1,
                      );
                    } else t.classList.remove(this.config.openClass);
                  },
                },
                {
                  key: "closeModalById",
                  value: function (e) {
                    ((this.modal = document.getElementById(e)),
                      this.modal && this.closeModal());
                  },
                },
                {
                  key: "scrollBehaviour",
                  value: function (e) {
                    if (this.config.disableScroll) {
                      var t = document.querySelector("body");
                      switch (e) {
                        case "enable":
                          Object.assign(t.style, { overflow: "" });
                          break;
                        case "disable":
                          Object.assign(t.style, { overflow: "hidden" });
                      }
                    }
                  },
                },
                {
                  key: "addEventListeners",
                  value: function () {
                    (this.modal.addEventListener("touchstart", this.onClick),
                      this.modal.addEventListener("click", this.onClick),
                      document.addEventListener("keydown", this.onKeydown));
                  },
                },
                {
                  key: "removeEventListeners",
                  value: function () {
                    (this.modal.removeEventListener("touchstart", this.onClick),
                      this.modal.removeEventListener("click", this.onClick),
                      document.removeEventListener("keydown", this.onKeydown));
                  },
                },
                {
                  key: "onClick",
                  value: function (e) {
                    (e.target.hasAttribute(this.config.closeTrigger) ||
                      e.target.parentNode.hasAttribute(
                        this.config.closeTrigger,
                      )) &&
                      (e.preventDefault(),
                      e.stopPropagation(),
                      this.closeModal(e));
                  },
                },
                {
                  key: "onKeydown",
                  value: function (e) {
                    (27 === e.keyCode && this.closeModal(e),
                      9 === e.keyCode && this.retainFocus(e));
                  },
                },
                {
                  key: "getFocusableNodes",
                  value: function () {
                    var e = this.modal.querySelectorAll(o);
                    return Array.apply(void 0, r(e));
                  },
                },
                {
                  key: "setFocusToFirstNode",
                  value: function () {
                    var e = this;
                    if (!this.config.disableFocus) {
                      var t = this.getFocusableNodes();
                      if (0 !== t.length) {
                        var n = t.filter(function (t) {
                          return !t.hasAttribute(e.config.closeTrigger);
                        });
                        (n.length > 0 && n[0].focus(),
                          0 === n.length && t[0].focus());
                      }
                    }
                  },
                },
                {
                  key: "retainFocus",
                  value: function (e) {
                    var t = this.getFocusableNodes();
                    if (0 !== t.length)
                      if (
                        ((t = t.filter(function (e) {
                          return null !== e.offsetParent;
                        })),
                        this.modal.contains(document.activeElement))
                      ) {
                        var n = t.indexOf(document.activeElement);
                        (e.shiftKey &&
                          0 === n &&
                          (t[t.length - 1].focus(), e.preventDefault()),
                          !e.shiftKey &&
                            t.length > 0 &&
                            n === t.length - 1 &&
                            (t[0].focus(), e.preventDefault()));
                      } else t[0].focus();
                  },
                },
              ]) && i(t.prototype, n),
              e
            );
          })()),
          (l = null),
          (c = function (e) {
            if (!document.getElementById(e))
              return (
                console.warn(
                  "MicroModal: ❗Seems like you have missed %c'".concat(e, "'"),
                  "background-color: #f8f9fa;color: #50596c;font-weight: bold;",
                  "ID somewhere in your code. Refer example below to resolve it.",
                ),
                console.warn(
                  "%cExample:",
                  "background-color: #f8f9fa;color: #50596c;font-weight: bold;",
                  '<div class="modal" id="'.concat(e, '"></div>'),
                ),
                !1
              );
          }),
          (d = function (e, t) {
            if (
              ((function (e) {
                e.length <= 0 &&
                  (console.warn(
                    "MicroModal: ❗Please specify at least one %c'micromodal-trigger'",
                    "background-color: #f8f9fa;color: #50596c;font-weight: bold;",
                    "data attribute.",
                  ),
                  console.warn(
                    "%cExample:",
                    "background-color: #f8f9fa;color: #50596c;font-weight: bold;",
                    '<a href="#" data-micromodal-trigger="my-modal"></a>',
                  ));
              })(e),
              !t)
            )
              return !0;
            for (var n in t) c(n);
            return !0;
          }),
          {
            init: function (e) {
              var t = Object.assign(
                  {},
                  { openTrigger: "data-micromodal-trigger" },
                  e,
                ),
                n = r(
                  document.querySelectorAll("[".concat(t.openTrigger, "]")),
                ),
                i = (function (e, t) {
                  var n = [];
                  return (
                    e.forEach(function (e) {
                      var i = e.attributes[t].value;
                      (void 0 === n[i] && (n[i] = []), n[i].push(e));
                    }),
                    n
                  );
                })(n, t.openTrigger);
              if (!0 !== t.debugMode || !1 !== d(n, i))
                for (var a in i) {
                  var o = i[a];
                  ((t.targetModal = a), (t.triggers = r(o)), (l = new s(t)));
                }
            },
            show: function (e, t) {
              var n = t || {};
              ((n.targetModal = e),
                (!0 === n.debugMode && !1 === c(e)) ||
                  (l && l.removeEventListeners(), (l = new s(n)).showModal()));
            },
            close: function (e) {
              e ? l.closeModalById(e) : l.closeModal();
            },
          });
      "undefined" != typeof window && (window.MicroModal = u);
      const p = u;
    },
    68443: (e, t, n) => {
      "use strict";
      Object.defineProperty(t, "__esModule", { value: !0 });
      var i = n(14274);
      !(function () {
        var e = document.querySelector(
            ".l-main.-caseStudy, .l-main.-contentHub",
          ),
          t = document.querySelector(".c-heroSec .c-video.-vimeoPlayer"),
          n = null == t ? void 0 : t.dataset.padding;
        if (e && t && n) {
          window.addEventListener("resize", function () {
            (0, i.isTabletRes)()
              ? (t.style.paddingTop = "".concat(
                  (window.innerWidth * (parseInt(n) / 100)).toString(),
                  "px",
                ))
              : (t.style.paddingTop = "".concat(n, "%"));
          });
          var r = document.createEvent("Event");
          (r.initEvent("resize", !1, !0), window.dispatchEvent(r));
        }
      })();
    },
    69376: () => {
      "use strict";
      !(function () {
        var e = document.querySelector(".c-downloadFormSec");
        if (e) {
          var t = e.querySelectorAll(".f-input"),
            n = e.querySelector(".c-btn");
          null == n ||
            n.addEventListener("click", function (e) {
              if (
                (e.preventDefault(),
                (r = 0),
                t.forEach(function (e) {
                  e.validity.valid && r++;
                }),
                r >= t.length)
              ) {
                var i = n.getAttribute("data-file");
                i && (window.location.href = i);
              }
              var r;
            });
        }
      })();
    },
    70751: function (e, t, n) {
      "use strict";
      var i =
        (this && this.__importDefault) ||
        function (e) {
          return e && e.__esModule ? e : { default: e };
        };
      (Object.defineProperty(t, "__esModule", { value: !0 }),
        i(n(31196)).default.polyfill());
    },
    71094: (e, t, n) => {
      "use strict";
      (n.r(t),
        n.d(t, {
          A11y: () => v,
          Autoplay: () => w,
          Controller: () => m,
          EffectCards: () => N,
          EffectCoverflow: () => q,
          EffectCreative: () => z,
          EffectCube: () => I,
          EffectFade: () => O,
          EffectFlip: () => D,
          FreeMode: () => E,
          Grid: () => S,
          HashNavigation: () => y,
          History: () => g,
          Keyboard: () => o,
          Manipulation: () => k,
          Mousewheel: () => s,
          Navigation: () => c,
          Pagination: () => u,
          Parallax: () => f,
          Scrollbar: () => p,
          Thumbs: () => b,
          Virtual: () => a,
          Zoom: () => h,
        }));
      var i = n(12375),
        r = n(17044);
      function a(e) {
        let t,
          { swiper: n, extendParams: a, on: o, emit: s } = e;
        a({
          virtual: {
            enabled: !1,
            slides: [],
            cache: !0,
            renderSlide: null,
            renderExternal: null,
            renderExternalUpdate: !0,
            addSlidesBefore: 0,
            addSlidesAfter: 0,
          },
        });
        const l = (0, i.g)();
        n.virtual = {
          cache: {},
          from: void 0,
          to: void 0,
          slides: [],
          offset: 0,
          slidesGrid: [],
        };
        const c = l.createElement("div");
        function d(e, t) {
          const i = n.params.virtual;
          if (i.cache && n.virtual.cache[t]) return n.virtual.cache[t];
          let a;
          return (
            i.renderSlide
              ? ((a = i.renderSlide.call(n, e, t)),
                "string" == typeof a &&
                  ((c.innerHTML = a), (a = c.children[0])))
              : (a = n.isElement
                  ? (0, r.c)("swiper-slide")
                  : (0, r.c)("div", n.params.slideClass)),
            a.setAttribute("data-swiper-slide-index", t),
            i.renderSlide || (a.innerHTML = e),
            i.cache && (n.virtual.cache[t] = a),
            a
          );
        }
        function u(e, t) {
          const {
            slidesPerView: i,
            slidesPerGroup: a,
            centeredSlides: o,
            loop: l,
            initialSlide: c,
          } = n.params;
          if (t && !l && c > 0) return;
          const { addSlidesBefore: u, addSlidesAfter: p } = n.params.virtual,
            { from: f, to: h, slides: m, slidesGrid: v, offset: g } = n.virtual;
          n.params.cssMode || n.updateActiveIndex();
          const y = n.activeIndex || 0;
          let w, b, E;
          ((w = n.rtlTranslate ? "right" : n.isHorizontal() ? "left" : "top"),
            o
              ? ((b = Math.floor(i / 2) + a + p),
                (E = Math.floor(i / 2) + a + u))
              : ((b = i + (a - 1) + p), (E = (l ? i : a) + u)));
          let S = y - E,
            x = y + b;
          l || ((S = Math.max(S, 0)), (x = Math.min(x, m.length - 1)));
          let T = (n.slidesGrid[S] || 0) - (n.slidesGrid[0] || 0);
          function L() {
            (n.updateSlides(),
              n.updateProgress(),
              n.updateSlidesClasses(),
              s("virtualUpdate"));
          }
          if (
            (l && y >= E
              ? ((S -= E), o || (T += n.slidesGrid[0]))
              : l && y < E && ((S = -E), o && (T += n.slidesGrid[0])),
            Object.assign(n.virtual, {
              from: S,
              to: x,
              offset: T,
              slidesGrid: n.slidesGrid,
              slidesBefore: E,
              slidesAfter: b,
            }),
            f === S && h === x && !e)
          )
            return (
              n.slidesGrid !== v &&
                T !== g &&
                n.slides.forEach((e) => {
                  e.style[w] = T - Math.abs(n.cssOverflowAdjustment()) + "px";
                }),
              n.updateProgress(),
              void s("virtualUpdate")
            );
          if (n.params.virtual.renderExternal)
            return (
              n.params.virtual.renderExternal.call(n, {
                offset: T,
                from: S,
                to: x,
                slides: (function () {
                  const e = [];
                  for (let t = S; t <= x; t += 1) e.push(m[t]);
                  return e;
                })(),
              }),
              void (n.params.virtual.renderExternalUpdate
                ? L()
                : s("virtualUpdate"))
            );
          const C = [],
            M = [],
            k = (e) => {
              let t = e;
              return (
                e < 0 ? (t = m.length + e) : t >= m.length && (t -= m.length),
                t
              );
            };
          if (e)
            n.slides
              .filter((e) => e.matches(`.${n.params.slideClass}, swiper-slide`))
              .forEach((e) => {
                e.remove();
              });
          else
            for (let e = f; e <= h; e += 1)
              if (e < S || e > x) {
                const t = k(e);
                n.slides
                  .filter((e) =>
                    e.matches(
                      `.${n.params.slideClass}[data-swiper-slide-index="${t}"], swiper-slide[data-swiper-slide-index="${t}"]`,
                    ),
                  )
                  .forEach((e) => {
                    e.remove();
                  });
              }
          const _ = l ? -m.length : 0,
            A = l ? 2 * m.length : m.length;
          for (let t = _; t < A; t += 1)
            if (t >= S && t <= x) {
              const n = k(t);
              void 0 === h || e
                ? M.push(n)
                : (t > h && M.push(n), t < f && C.push(n));
            }
          if (
            (M.forEach((e) => {
              n.slidesEl.append(d(m[e], e));
            }),
            l)
          )
            for (let e = C.length - 1; e >= 0; e -= 1) {
              const t = C[e];
              n.slidesEl.prepend(d(m[t], t));
            }
          else
            (C.sort((e, t) => t - e),
              C.forEach((e) => {
                n.slidesEl.prepend(d(m[e], e));
              }));
          ((0, r.e)(n.slidesEl, ".swiper-slide, swiper-slide").forEach((e) => {
            e.style[w] = T - Math.abs(n.cssOverflowAdjustment()) + "px";
          }),
            L());
        }
        (o("beforeInit", () => {
          if (!n.params.virtual.enabled) return;
          let e;
          if (void 0 === n.passedParams.virtual.slides) {
            const t = [...n.slidesEl.children].filter((e) =>
              e.matches(`.${n.params.slideClass}, swiper-slide`),
            );
            t &&
              t.length &&
              ((n.virtual.slides = [...t]),
              (e = !0),
              t.forEach((e, t) => {
                (e.setAttribute("data-swiper-slide-index", t),
                  (n.virtual.cache[t] = e),
                  e.remove());
              }));
          }
          (e || (n.virtual.slides = n.params.virtual.slides),
            n.classNames.push(`${n.params.containerModifierClass}virtual`),
            (n.params.watchSlidesProgress = !0),
            (n.originalParams.watchSlidesProgress = !0),
            u(!1, !0));
        }),
          o("setTranslate", () => {
            n.params.virtual.enabled &&
              (n.params.cssMode && !n._immediateVirtual
                ? (clearTimeout(t),
                  (t = setTimeout(() => {
                    u();
                  }, 100)))
                : u());
          }),
          o("init update resize", () => {
            n.params.virtual.enabled &&
              n.params.cssMode &&
              (0, r.s)(
                n.wrapperEl,
                "--swiper-virtual-size",
                `${n.virtualSize}px`,
              );
          }),
          Object.assign(n.virtual, {
            appendSlide: function (e) {
              if ("object" == typeof e && "length" in e)
                for (let t = 0; t < e.length; t += 1)
                  e[t] && n.virtual.slides.push(e[t]);
              else n.virtual.slides.push(e);
              u(!0);
            },
            prependSlide: function (e) {
              const t = n.activeIndex;
              let i = t + 1,
                r = 1;
              if (Array.isArray(e)) {
                for (let t = 0; t < e.length; t += 1)
                  e[t] && n.virtual.slides.unshift(e[t]);
                ((i = t + e.length), (r = e.length));
              } else n.virtual.slides.unshift(e);
              if (n.params.virtual.cache) {
                const e = n.virtual.cache,
                  t = {};
                (Object.keys(e).forEach((n) => {
                  const i = e[n],
                    a = i.getAttribute("data-swiper-slide-index");
                  (a &&
                    i.setAttribute(
                      "data-swiper-slide-index",
                      parseInt(a, 10) + r,
                    ),
                    (t[parseInt(n, 10) + r] = i));
                }),
                  (n.virtual.cache = t));
              }
              (u(!0), n.slideTo(i, 0));
            },
            removeSlide: function (e) {
              if (null == e) return;
              let t = n.activeIndex;
              if (Array.isArray(e))
                for (let i = e.length - 1; i >= 0; i -= 1)
                  (n.params.virtual.cache &&
                    (delete n.virtual.cache[e[i]],
                    Object.keys(n.virtual.cache).forEach((t) => {
                      t > e &&
                        ((n.virtual.cache[t - 1] = n.virtual.cache[t]),
                        n.virtual.cache[t - 1].setAttribute(
                          "data-swiper-slide-index",
                          t - 1,
                        ),
                        delete n.virtual.cache[t]);
                    })),
                    n.virtual.slides.splice(e[i], 1),
                    e[i] < t && (t -= 1),
                    (t = Math.max(t, 0)));
              else
                (n.params.virtual.cache &&
                  (delete n.virtual.cache[e],
                  Object.keys(n.virtual.cache).forEach((t) => {
                    t > e &&
                      ((n.virtual.cache[t - 1] = n.virtual.cache[t]),
                      n.virtual.cache[t - 1].setAttribute(
                        "data-swiper-slide-index",
                        t - 1,
                      ),
                      delete n.virtual.cache[t]);
                  })),
                  n.virtual.slides.splice(e, 1),
                  e < t && (t -= 1),
                  (t = Math.max(t, 0)));
              (u(!0), n.slideTo(t, 0));
            },
            removeAllSlides: function () {
              ((n.virtual.slides = []),
                n.params.virtual.cache && (n.virtual.cache = {}),
                u(!0),
                n.slideTo(0, 0));
            },
            update: u,
          }));
      }
      function o(e) {
        let { swiper: t, extendParams: n, on: a, emit: o } = e;
        const s = (0, i.g)(),
          l = (0, i.a)();
        function c(e) {
          if (!t.enabled) return;
          const { rtlTranslate: n } = t;
          let i = e;
          i.originalEvent && (i = i.originalEvent);
          const a = i.keyCode || i.charCode,
            c = t.params.keyboard.pageUpDown,
            d = c && 33 === a,
            u = c && 34 === a,
            p = 37 === a,
            f = 39 === a,
            h = 38 === a,
            m = 40 === a;
          if (
            !t.allowSlideNext &&
            ((t.isHorizontal() && f) || (t.isVertical() && m) || u)
          )
            return !1;
          if (
            !t.allowSlidePrev &&
            ((t.isHorizontal() && p) || (t.isVertical() && h) || d)
          )
            return !1;
          if (
            !(
              i.shiftKey ||
              i.altKey ||
              i.ctrlKey ||
              i.metaKey ||
              (s.activeElement &&
                s.activeElement.nodeName &&
                ("input" === s.activeElement.nodeName.toLowerCase() ||
                  "textarea" === s.activeElement.nodeName.toLowerCase()))
            )
          ) {
            if (
              t.params.keyboard.onlyInViewport &&
              (d || u || p || f || h || m)
            ) {
              let e = !1;
              if (
                (0, r.a)(t.el, `.${t.params.slideClass}, swiper-slide`).length >
                  0 &&
                0 === (0, r.a)(t.el, `.${t.params.slideActiveClass}`).length
              )
                return;
              const i = t.el,
                a = i.clientWidth,
                o = i.clientHeight,
                s = l.innerWidth,
                c = l.innerHeight,
                d = (0, r.b)(i);
              n && (d.left -= i.scrollLeft);
              const u = [
                [d.left, d.top],
                [d.left + a, d.top],
                [d.left, d.top + o],
                [d.left + a, d.top + o],
              ];
              for (let t = 0; t < u.length; t += 1) {
                const n = u[t];
                if (n[0] >= 0 && n[0] <= s && n[1] >= 0 && n[1] <= c) {
                  if (0 === n[0] && 0 === n[1]) continue;
                  e = !0;
                }
              }
              if (!e) return;
            }
            (t.isHorizontal()
              ? ((d || u || p || f) &&
                  (i.preventDefault
                    ? i.preventDefault()
                    : (i.returnValue = !1)),
                (((u || f) && !n) || ((d || p) && n)) && t.slideNext(),
                (((d || p) && !n) || ((u || f) && n)) && t.slidePrev())
              : ((d || u || h || m) &&
                  (i.preventDefault
                    ? i.preventDefault()
                    : (i.returnValue = !1)),
                (u || m) && t.slideNext(),
                (d || h) && t.slidePrev()),
              o("keyPress", a));
          }
        }
        function d() {
          t.keyboard.enabled ||
            (s.addEventListener("keydown", c), (t.keyboard.enabled = !0));
        }
        function u() {
          t.keyboard.enabled &&
            (s.removeEventListener("keydown", c), (t.keyboard.enabled = !1));
        }
        ((t.keyboard = { enabled: !1 }),
          n({ keyboard: { enabled: !1, onlyInViewport: !0, pageUpDown: !0 } }),
          a("init", () => {
            t.params.keyboard.enabled && d();
          }),
          a("destroy", () => {
            t.keyboard.enabled && u();
          }),
          Object.assign(t.keyboard, { enable: d, disable: u }));
      }
      function s(e) {
        let { swiper: t, extendParams: n, on: a, emit: o } = e;
        const s = (0, i.a)();
        let l;
        (n({
          mousewheel: {
            enabled: !1,
            releaseOnEdges: !1,
            invert: !1,
            forceToAxis: !1,
            sensitivity: 1,
            eventsTarget: "container",
            thresholdDelta: null,
            thresholdTime: null,
            noMousewheelClass: "swiper-no-mousewheel",
          },
        }),
          (t.mousewheel = { enabled: !1 }));
        let c,
          d = (0, r.d)();
        const u = [];
        function p() {
          t.enabled && (t.mouseEntered = !0);
        }
        function f() {
          t.enabled && (t.mouseEntered = !1);
        }
        function h(e) {
          return (
            !(
              t.params.mousewheel.thresholdDelta &&
              e.delta < t.params.mousewheel.thresholdDelta
            ) &&
            !(
              t.params.mousewheel.thresholdTime &&
              (0, r.d)() - d < t.params.mousewheel.thresholdTime
            ) &&
            ((e.delta >= 6 && (0, r.d)() - d < 60) ||
              (e.direction < 0
                ? (t.isEnd && !t.params.loop) ||
                  t.animating ||
                  (t.slideNext(), o("scroll", e.raw))
                : (t.isBeginning && !t.params.loop) ||
                  t.animating ||
                  (t.slidePrev(), o("scroll", e.raw)),
              (d = new s.Date().getTime()),
              !1))
          );
        }
        function m(e) {
          let n = e,
            i = !0;
          if (!t.enabled) return;
          if (e.target.closest(`.${t.params.mousewheel.noMousewheelClass}`))
            return;
          const a = t.params.mousewheel;
          t.params.cssMode && n.preventDefault();
          let s = t.el;
          "container" !== t.params.mousewheel.eventsTarget &&
            (s = document.querySelector(t.params.mousewheel.eventsTarget));
          const d = s && s.contains(n.target);
          if (!t.mouseEntered && !d && !a.releaseOnEdges) return !0;
          n.originalEvent && (n = n.originalEvent);
          let p = 0;
          const f = t.rtlTranslate ? -1 : 1,
            m = (function (e) {
              let t = 0,
                n = 0,
                i = 0,
                r = 0;
              return (
                "detail" in e && (n = e.detail),
                "wheelDelta" in e && (n = -e.wheelDelta / 120),
                "wheelDeltaY" in e && (n = -e.wheelDeltaY / 120),
                "wheelDeltaX" in e && (t = -e.wheelDeltaX / 120),
                "axis" in e &&
                  e.axis === e.HORIZONTAL_AXIS &&
                  ((t = n), (n = 0)),
                (i = 10 * t),
                (r = 10 * n),
                "deltaY" in e && (r = e.deltaY),
                "deltaX" in e && (i = e.deltaX),
                e.shiftKey && !i && ((i = r), (r = 0)),
                (i || r) &&
                  e.deltaMode &&
                  (1 === e.deltaMode
                    ? ((i *= 40), (r *= 40))
                    : ((i *= 800), (r *= 800))),
                i && !t && (t = i < 1 ? -1 : 1),
                r && !n && (n = r < 1 ? -1 : 1),
                { spinX: t, spinY: n, pixelX: i, pixelY: r }
              );
            })(n);
          if (a.forceToAxis)
            if (t.isHorizontal()) {
              if (!(Math.abs(m.pixelX) > Math.abs(m.pixelY))) return !0;
              p = -m.pixelX * f;
            } else {
              if (!(Math.abs(m.pixelY) > Math.abs(m.pixelX))) return !0;
              p = -m.pixelY;
            }
          else
            p =
              Math.abs(m.pixelX) > Math.abs(m.pixelY)
                ? -m.pixelX * f
                : -m.pixelY;
          if (0 === p) return !0;
          a.invert && (p = -p);
          let v = t.getTranslate() + p * a.sensitivity;
          if (
            (v >= t.minTranslate() && (v = t.minTranslate()),
            v <= t.maxTranslate() && (v = t.maxTranslate()),
            (i =
              !!t.params.loop ||
              !(v === t.minTranslate() || v === t.maxTranslate())),
            i && t.params.nested && n.stopPropagation(),
            t.params.freeMode && t.params.freeMode.enabled)
          ) {
            const e = {
                time: (0, r.d)(),
                delta: Math.abs(p),
                direction: Math.sign(p),
              },
              i =
                c &&
                e.time < c.time + 500 &&
                e.delta <= c.delta &&
                e.direction === c.direction;
            if (!i) {
              c = void 0;
              let s = t.getTranslate() + p * a.sensitivity;
              const d = t.isBeginning,
                f = t.isEnd;
              if (
                (s >= t.minTranslate() && (s = t.minTranslate()),
                s <= t.maxTranslate() && (s = t.maxTranslate()),
                t.setTransition(0),
                t.setTranslate(s),
                t.updateProgress(),
                t.updateActiveIndex(),
                t.updateSlidesClasses(),
                ((!d && t.isBeginning) || (!f && t.isEnd)) &&
                  t.updateSlidesClasses(),
                t.params.loop &&
                  t.loopFix({
                    direction: e.direction < 0 ? "next" : "prev",
                    byMousewheel: !0,
                  }),
                t.params.freeMode.sticky)
              ) {
                (clearTimeout(l), (l = void 0), u.length >= 15 && u.shift());
                const n = u.length ? u[u.length - 1] : void 0,
                  i = u[0];
                if (
                  (u.push(e),
                  n && (e.delta > n.delta || e.direction !== n.direction))
                )
                  u.splice(0);
                else if (
                  u.length >= 15 &&
                  e.time - i.time < 500 &&
                  i.delta - e.delta >= 1 &&
                  e.delta <= 6
                ) {
                  const n = p > 0 ? 0.8 : 0.2;
                  ((c = e),
                    u.splice(0),
                    (l = (0, r.n)(() => {
                      t.slideToClosest(t.params.speed, !0, void 0, n);
                    }, 0)));
                }
                l ||
                  (l = (0, r.n)(() => {
                    ((c = e),
                      u.splice(0),
                      t.slideToClosest(t.params.speed, !0, void 0, 0.5));
                  }, 500));
              }
              if (
                (i || o("scroll", n),
                t.params.autoplay &&
                  t.params.autoplayDisableOnInteraction &&
                  t.autoplay.stop(),
                a.releaseOnEdges &&
                  (s === t.minTranslate() || s === t.maxTranslate()))
              )
                return !0;
            }
          } else {
            const n = {
              time: (0, r.d)(),
              delta: Math.abs(p),
              direction: Math.sign(p),
              raw: e,
            };
            u.length >= 2 && u.shift();
            const i = u.length ? u[u.length - 1] : void 0;
            if (
              (u.push(n),
              i
                ? (n.direction !== i.direction ||
                    n.delta > i.delta ||
                    n.time > i.time + 150) &&
                  h(n)
                : h(n),
              (function (e) {
                const n = t.params.mousewheel;
                if (e.direction < 0) {
                  if (t.isEnd && !t.params.loop && n.releaseOnEdges) return !0;
                } else if (t.isBeginning && !t.params.loop && n.releaseOnEdges)
                  return !0;
                return !1;
              })(n))
            )
              return !0;
          }
          return (
            n.preventDefault ? n.preventDefault() : (n.returnValue = !1),
            !1
          );
        }
        function v(e) {
          let n = t.el;
          ("container" !== t.params.mousewheel.eventsTarget &&
            (n = document.querySelector(t.params.mousewheel.eventsTarget)),
            n[e]("mouseenter", p),
            n[e]("mouseleave", f),
            n[e]("wheel", m));
        }
        function g() {
          return t.params.cssMode
            ? (t.wrapperEl.removeEventListener("wheel", m), !0)
            : !t.mousewheel.enabled &&
                (v("addEventListener"), (t.mousewheel.enabled = !0), !0);
        }
        function y() {
          return t.params.cssMode
            ? (t.wrapperEl.addEventListener(event, m), !0)
            : !!t.mousewheel.enabled &&
                (v("removeEventListener"), (t.mousewheel.enabled = !1), !0);
        }
        (a("init", () => {
          (!t.params.mousewheel.enabled && t.params.cssMode && y(),
            t.params.mousewheel.enabled && g());
        }),
          a("destroy", () => {
            (t.params.cssMode && g(), t.mousewheel.enabled && y());
          }),
          Object.assign(t.mousewheel, { enable: g, disable: y }));
      }
      function l(e, t, n, i) {
        return (
          e.params.createElements &&
            Object.keys(i).forEach((a) => {
              if (!n[a] && !0 === n.auto) {
                let o = (0, r.e)(e.el, `.${i[a]}`)[0];
                (o ||
                  ((o = (0, r.c)("div", i[a])),
                  (o.className = i[a]),
                  e.el.append(o)),
                  (n[a] = o),
                  (t[a] = o));
              }
            }),
          n
        );
      }
      function c(e) {
        let { swiper: t, extendParams: n, on: i, emit: a } = e;
        function o(e) {
          let n;
          return e &&
            "string" == typeof e &&
            t.isElement &&
            ((n = t.el.querySelector(e)), n)
            ? n
            : (e &&
                ("string" == typeof e &&
                  (n = [...document.querySelectorAll(e)]),
                t.params.uniqueNavElements &&
                "string" == typeof e &&
                n &&
                n.length > 1 &&
                1 === t.el.querySelectorAll(e).length
                  ? (n = t.el.querySelector(e))
                  : n && 1 === n.length && (n = n[0])),
              e && !n ? e : n);
        }
        function s(e, n) {
          const i = t.params.navigation;
          (e = (0, r.m)(e)).forEach((e) => {
            e &&
              (e.classList[n ? "add" : "remove"](...i.disabledClass.split(" ")),
              "BUTTON" === e.tagName && (e.disabled = n),
              t.params.watchOverflow &&
                t.enabled &&
                e.classList[t.isLocked ? "add" : "remove"](i.lockClass));
          });
        }
        function c() {
          const { nextEl: e, prevEl: n } = t.navigation;
          if (t.params.loop) return (s(n, !1), void s(e, !1));
          (s(n, t.isBeginning && !t.params.rewind),
            s(e, t.isEnd && !t.params.rewind));
        }
        function d(e) {
          (e.preventDefault(),
            (!t.isBeginning || t.params.loop || t.params.rewind) &&
              (t.slidePrev(), a("navigationPrev")));
        }
        function u(e) {
          (e.preventDefault(),
            (!t.isEnd || t.params.loop || t.params.rewind) &&
              (t.slideNext(), a("navigationNext")));
        }
        function p() {
          const e = t.params.navigation;
          if (
            ((t.params.navigation = l(
              t,
              t.originalParams.navigation,
              t.params.navigation,
              { nextEl: "swiper-button-next", prevEl: "swiper-button-prev" },
            )),
            !e.nextEl && !e.prevEl)
          )
            return;
          let n = o(e.nextEl),
            i = o(e.prevEl);
          (Object.assign(t.navigation, { nextEl: n, prevEl: i }),
            (n = (0, r.m)(n)),
            (i = (0, r.m)(i)));
          const a = (n, i) => {
            (n && n.addEventListener("click", "next" === i ? u : d),
              !t.enabled && n && n.classList.add(...e.lockClass.split(" ")));
          };
          (n.forEach((e) => a(e, "next")), i.forEach((e) => a(e, "prev")));
        }
        function f() {
          let { nextEl: e, prevEl: n } = t.navigation;
          ((e = (0, r.m)(e)), (n = (0, r.m)(n)));
          const i = (e, n) => {
            (e.removeEventListener("click", "next" === n ? u : d),
              e.classList.remove(
                ...t.params.navigation.disabledClass.split(" "),
              ));
          };
          (e.forEach((e) => i(e, "next")), n.forEach((e) => i(e, "prev")));
        }
        (n({
          navigation: {
            nextEl: null,
            prevEl: null,
            hideOnClick: !1,
            disabledClass: "swiper-button-disabled",
            hiddenClass: "swiper-button-hidden",
            lockClass: "swiper-button-lock",
            navigationDisabledClass: "swiper-navigation-disabled",
          },
        }),
          (t.navigation = { nextEl: null, prevEl: null }),
          i("init", () => {
            !1 === t.params.navigation.enabled ? h() : (p(), c());
          }),
          i("toEdge fromEdge lock unlock", () => {
            c();
          }),
          i("destroy", () => {
            f();
          }),
          i("enable disable", () => {
            let { nextEl: e, prevEl: n } = t.navigation;
            ((e = (0, r.m)(e)),
              (n = (0, r.m)(n)),
              t.enabled
                ? c()
                : [...e, ...n]
                    .filter((e) => !!e)
                    .forEach((e) =>
                      e.classList.add(t.params.navigation.lockClass),
                    ));
          }),
          i("click", (e, n) => {
            let { nextEl: i, prevEl: o } = t.navigation;
            ((i = (0, r.m)(i)), (o = (0, r.m)(o)));
            const s = n.target;
            let l = o.includes(s) || i.includes(s);
            if (t.isElement && !l) {
              const e = n.path || (n.composedPath && n.composedPath());
              e && (l = e.find((e) => i.includes(e) || o.includes(e)));
            }
            if (t.params.navigation.hideOnClick && !l) {
              if (
                t.pagination &&
                t.params.pagination &&
                t.params.pagination.clickable &&
                (t.pagination.el === s || t.pagination.el.contains(s))
              )
                return;
              let e;
              (i.length
                ? (e = i[0].classList.contains(t.params.navigation.hiddenClass))
                : o.length &&
                  (e = o[0].classList.contains(
                    t.params.navigation.hiddenClass,
                  )),
                a(!0 === e ? "navigationShow" : "navigationHide"),
                [...i, ...o]
                  .filter((e) => !!e)
                  .forEach((e) =>
                    e.classList.toggle(t.params.navigation.hiddenClass),
                  ));
            }
          }));
        const h = () => {
          (t.el.classList.add(
            ...t.params.navigation.navigationDisabledClass.split(" "),
          ),
            f());
        };
        Object.assign(t.navigation, {
          enable: () => {
            (t.el.classList.remove(
              ...t.params.navigation.navigationDisabledClass.split(" "),
            ),
              p(),
              c());
          },
          disable: h,
          update: c,
          init: p,
          destroy: f,
        });
      }
      function d(e) {
        return (
          void 0 === e && (e = ""),
          `.${e
            .trim()
            .replace(/([\.:!+\/])/g, "\\$1")
            .replace(/ /g, ".")}`
        );
      }
      function u(e) {
        let { swiper: t, extendParams: n, on: i, emit: a } = e;
        const o = "swiper-pagination";
        let s;
        (n({
          pagination: {
            el: null,
            bulletElement: "span",
            clickable: !1,
            hideOnClick: !1,
            renderBullet: null,
            renderProgressbar: null,
            renderFraction: null,
            renderCustom: null,
            progressbarOpposite: !1,
            type: "bullets",
            dynamicBullets: !1,
            dynamicMainBullets: 1,
            formatFractionCurrent: (e) => e,
            formatFractionTotal: (e) => e,
            bulletClass: `${o}-bullet`,
            bulletActiveClass: `${o}-bullet-active`,
            modifierClass: `${o}-`,
            currentClass: `${o}-current`,
            totalClass: `${o}-total`,
            hiddenClass: `${o}-hidden`,
            progressbarFillClass: `${o}-progressbar-fill`,
            progressbarOppositeClass: `${o}-progressbar-opposite`,
            clickableClass: `${o}-clickable`,
            lockClass: `${o}-lock`,
            horizontalClass: `${o}-horizontal`,
            verticalClass: `${o}-vertical`,
            paginationDisabledClass: `${o}-disabled`,
          },
        }),
          (t.pagination = { el: null, bullets: [] }));
        let c = 0;
        function u() {
          return (
            !t.params.pagination.el ||
            !t.pagination.el ||
            (Array.isArray(t.pagination.el) && 0 === t.pagination.el.length)
          );
        }
        function p(e, n) {
          const { bulletActiveClass: i } = t.params.pagination;
          e &&
            (e = e[("prev" === n ? "previous" : "next") + "ElementSibling"]) &&
            (e.classList.add(`${i}-${n}`),
            (e = e[("prev" === n ? "previous" : "next") + "ElementSibling"]) &&
              e.classList.add(`${i}-${n}-${n}`));
        }
        function f(e) {
          const n = e.target.closest(d(t.params.pagination.bulletClass));
          if (!n) return;
          e.preventDefault();
          const i = (0, r.h)(n) * t.params.slidesPerGroup;
          if (t.params.loop) {
            if (t.realIndex === i) return;
            t.slideToLoop(i);
          } else t.slideTo(i);
        }
        function h() {
          const e = t.rtl,
            n = t.params.pagination;
          if (u()) return;
          let i,
            o,
            l = t.pagination.el;
          l = (0, r.m)(l);
          const f =
              t.virtual && t.params.virtual.enabled
                ? t.virtual.slides.length
                : t.slides.length,
            h = t.params.loop
              ? Math.ceil(f / t.params.slidesPerGroup)
              : t.snapGrid.length;
          if (
            (t.params.loop
              ? ((o = t.previousRealIndex || 0),
                (i =
                  t.params.slidesPerGroup > 1
                    ? Math.floor(t.realIndex / t.params.slidesPerGroup)
                    : t.realIndex))
              : void 0 !== t.snapIndex
                ? ((i = t.snapIndex), (o = t.previousSnapIndex))
                : ((o = t.previousIndex || 0), (i = t.activeIndex || 0)),
            "bullets" === n.type &&
              t.pagination.bullets &&
              t.pagination.bullets.length > 0)
          ) {
            const a = t.pagination.bullets;
            let d, u, f;
            if (
              (n.dynamicBullets &&
                ((s = (0, r.f)(
                  a[0],
                  t.isHorizontal() ? "width" : "height",
                  !0,
                )),
                l.forEach((e) => {
                  e.style[t.isHorizontal() ? "width" : "height"] =
                    s * (n.dynamicMainBullets + 4) + "px";
                }),
                n.dynamicMainBullets > 1 &&
                  void 0 !== o &&
                  ((c += i - (o || 0)),
                  c > n.dynamicMainBullets - 1
                    ? (c = n.dynamicMainBullets - 1)
                    : c < 0 && (c = 0)),
                (d = Math.max(i - c, 0)),
                (u = d + (Math.min(a.length, n.dynamicMainBullets) - 1)),
                (f = (u + d) / 2)),
              a.forEach((e) => {
                const t = [
                  ...[
                    "",
                    "-next",
                    "-next-next",
                    "-prev",
                    "-prev-prev",
                    "-main",
                  ].map((e) => `${n.bulletActiveClass}${e}`),
                ]
                  .map((e) =>
                    "string" == typeof e && e.includes(" ") ? e.split(" ") : e,
                  )
                  .flat();
                e.classList.remove(...t);
              }),
              l.length > 1)
            )
              a.forEach((e) => {
                const a = (0, r.h)(e);
                (a === i
                  ? e.classList.add(...n.bulletActiveClass.split(" "))
                  : t.isElement && e.setAttribute("part", "bullet"),
                  n.dynamicBullets &&
                    (a >= d &&
                      a <= u &&
                      e.classList.add(
                        ...`${n.bulletActiveClass}-main`.split(" "),
                      ),
                    a === d && p(e, "prev"),
                    a === u && p(e, "next")));
              });
            else {
              const e = a[i];
              if (
                (e && e.classList.add(...n.bulletActiveClass.split(" ")),
                t.isElement &&
                  a.forEach((e, t) => {
                    e.setAttribute(
                      "part",
                      t === i ? "bullet-active" : "bullet",
                    );
                  }),
                n.dynamicBullets)
              ) {
                const e = a[d],
                  t = a[u];
                for (let e = d; e <= u; e += 1)
                  a[e] &&
                    a[e].classList.add(
                      ...`${n.bulletActiveClass}-main`.split(" "),
                    );
                (p(e, "prev"), p(t, "next"));
              }
            }
            if (n.dynamicBullets) {
              const i = Math.min(a.length, n.dynamicMainBullets + 4),
                r = (s * i - s) / 2 - f * s,
                o = e ? "right" : "left";
              a.forEach((e) => {
                e.style[t.isHorizontal() ? o : "top"] = `${r}px`;
              });
            }
          }
          l.forEach((e, r) => {
            if (
              ("fraction" === n.type &&
                (e.querySelectorAll(d(n.currentClass)).forEach((e) => {
                  e.textContent = n.formatFractionCurrent(i + 1);
                }),
                e.querySelectorAll(d(n.totalClass)).forEach((e) => {
                  e.textContent = n.formatFractionTotal(h);
                })),
              "progressbar" === n.type)
            ) {
              let r;
              r = n.progressbarOpposite
                ? t.isHorizontal()
                  ? "vertical"
                  : "horizontal"
                : t.isHorizontal()
                  ? "horizontal"
                  : "vertical";
              const a = (i + 1) / h;
              let o = 1,
                s = 1;
              ("horizontal" === r ? (o = a) : (s = a),
                e.querySelectorAll(d(n.progressbarFillClass)).forEach((e) => {
                  ((e.style.transform = `translate3d(0,0,0) scaleX(${o}) scaleY(${s})`),
                    (e.style.transitionDuration = `${t.params.speed}ms`));
                }));
            }
            ("custom" === n.type && n.renderCustom
              ? ((e.innerHTML = n.renderCustom(t, i + 1, h)),
                0 === r && a("paginationRender", e))
              : (0 === r && a("paginationRender", e), a("paginationUpdate", e)),
              t.params.watchOverflow &&
                t.enabled &&
                e.classList[t.isLocked ? "add" : "remove"](n.lockClass));
          });
        }
        function m() {
          const e = t.params.pagination;
          if (u()) return;
          const n =
            t.virtual && t.params.virtual.enabled
              ? t.virtual.slides.length
              : t.grid && t.params.grid.rows > 1
                ? t.slides.length / Math.ceil(t.params.grid.rows)
                : t.slides.length;
          let i = t.pagination.el;
          i = (0, r.m)(i);
          let o = "";
          if ("bullets" === e.type) {
            let i = t.params.loop
              ? Math.ceil(n / t.params.slidesPerGroup)
              : t.snapGrid.length;
            t.params.freeMode && t.params.freeMode.enabled && i > n && (i = n);
            for (let n = 0; n < i; n += 1)
              e.renderBullet
                ? (o += e.renderBullet.call(t, n, e.bulletClass))
                : (o += `<${e.bulletElement} ${t.isElement ? 'part="bullet"' : ""} class="${e.bulletClass}"></${e.bulletElement}>`);
          }
          ("fraction" === e.type &&
            (o = e.renderFraction
              ? e.renderFraction.call(t, e.currentClass, e.totalClass)
              : `<span class="${e.currentClass}"></span> / <span class="${e.totalClass}"></span>`),
            "progressbar" === e.type &&
              (o = e.renderProgressbar
                ? e.renderProgressbar.call(t, e.progressbarFillClass)
                : `<span class="${e.progressbarFillClass}"></span>`),
            (t.pagination.bullets = []),
            i.forEach((n) => {
              ("custom" !== e.type && (n.innerHTML = o || ""),
                "bullets" === e.type &&
                  t.pagination.bullets.push(
                    ...n.querySelectorAll(d(e.bulletClass)),
                  ));
            }),
            "custom" !== e.type && a("paginationRender", i[0]));
        }
        function v() {
          t.params.pagination = l(
            t,
            t.originalParams.pagination,
            t.params.pagination,
            { el: "swiper-pagination" },
          );
          const e = t.params.pagination;
          if (!e.el) return;
          let n;
          ("string" == typeof e.el &&
            t.isElement &&
            (n = t.el.querySelector(e.el)),
            n ||
              "string" != typeof e.el ||
              (n = [...document.querySelectorAll(e.el)]),
            n || (n = e.el),
            n &&
              0 !== n.length &&
              (t.params.uniqueNavElements &&
                "string" == typeof e.el &&
                Array.isArray(n) &&
                n.length > 1 &&
                ((n = [...t.el.querySelectorAll(e.el)]),
                n.length > 1 &&
                  (n = n.filter((e) => (0, r.a)(e, ".swiper")[0] === t.el)[0])),
              Array.isArray(n) && 1 === n.length && (n = n[0]),
              Object.assign(t.pagination, { el: n }),
              (n = (0, r.m)(n)),
              n.forEach((n) => {
                ("bullets" === e.type &&
                  e.clickable &&
                  n.classList.add(...(e.clickableClass || "").split(" ")),
                  n.classList.add(e.modifierClass + e.type),
                  n.classList.add(
                    t.isHorizontal() ? e.horizontalClass : e.verticalClass,
                  ),
                  "bullets" === e.type &&
                    e.dynamicBullets &&
                    (n.classList.add(`${e.modifierClass}${e.type}-dynamic`),
                    (c = 0),
                    e.dynamicMainBullets < 1 && (e.dynamicMainBullets = 1)),
                  "progressbar" === e.type &&
                    e.progressbarOpposite &&
                    n.classList.add(e.progressbarOppositeClass),
                  e.clickable && n.addEventListener("click", f),
                  t.enabled || n.classList.add(e.lockClass));
              })));
        }
        function g() {
          const e = t.params.pagination;
          if (u()) return;
          let n = t.pagination.el;
          (n &&
            ((n = (0, r.m)(n)),
            n.forEach((n) => {
              (n.classList.remove(e.hiddenClass),
                n.classList.remove(e.modifierClass + e.type),
                n.classList.remove(
                  t.isHorizontal() ? e.horizontalClass : e.verticalClass,
                ),
                e.clickable &&
                  (n.classList.remove(...(e.clickableClass || "").split(" ")),
                  n.removeEventListener("click", f)));
            })),
            t.pagination.bullets &&
              t.pagination.bullets.forEach((t) =>
                t.classList.remove(...e.bulletActiveClass.split(" ")),
              ));
        }
        (i("changeDirection", () => {
          if (!t.pagination || !t.pagination.el) return;
          const e = t.params.pagination;
          let { el: n } = t.pagination;
          ((n = (0, r.m)(n)),
            n.forEach((n) => {
              (n.classList.remove(e.horizontalClass, e.verticalClass),
                n.classList.add(
                  t.isHorizontal() ? e.horizontalClass : e.verticalClass,
                ));
            }));
        }),
          i("init", () => {
            !1 === t.params.pagination.enabled ? y() : (v(), m(), h());
          }),
          i("activeIndexChange", () => {
            void 0 === t.snapIndex && h();
          }),
          i("snapIndexChange", () => {
            h();
          }),
          i("snapGridLengthChange", () => {
            (m(), h());
          }),
          i("destroy", () => {
            g();
          }),
          i("enable disable", () => {
            let { el: e } = t.pagination;
            e &&
              ((e = (0, r.m)(e)),
              e.forEach((e) =>
                e.classList[t.enabled ? "remove" : "add"](
                  t.params.pagination.lockClass,
                ),
              ));
          }),
          i("lock unlock", () => {
            h();
          }),
          i("click", (e, n) => {
            const i = n.target,
              o = (0, r.m)(t.pagination.el);
            if (
              t.params.pagination.el &&
              t.params.pagination.hideOnClick &&
              o &&
              o.length > 0 &&
              !i.classList.contains(t.params.pagination.bulletClass)
            ) {
              if (
                t.navigation &&
                ((t.navigation.nextEl && i === t.navigation.nextEl) ||
                  (t.navigation.prevEl && i === t.navigation.prevEl))
              )
                return;
              const e = o[0].classList.contains(
                t.params.pagination.hiddenClass,
              );
              (a(!0 === e ? "paginationShow" : "paginationHide"),
                o.forEach((e) =>
                  e.classList.toggle(t.params.pagination.hiddenClass),
                ));
            }
          }));
        const y = () => {
          t.el.classList.add(t.params.pagination.paginationDisabledClass);
          let { el: e } = t.pagination;
          (e &&
            ((e = (0, r.m)(e)),
            e.forEach((e) =>
              e.classList.add(t.params.pagination.paginationDisabledClass),
            )),
            g());
        };
        Object.assign(t.pagination, {
          enable: () => {
            t.el.classList.remove(t.params.pagination.paginationDisabledClass);
            let { el: e } = t.pagination;
            (e &&
              ((e = (0, r.m)(e)),
              e.forEach((e) =>
                e.classList.remove(t.params.pagination.paginationDisabledClass),
              )),
              v(),
              m(),
              h());
          },
          disable: y,
          render: m,
          update: h,
          init: v,
          destroy: g,
        });
      }
      function p(e) {
        let { swiper: t, extendParams: n, on: a, emit: o } = e;
        const s = (0, i.g)();
        let c,
          u,
          p,
          f,
          h = !1,
          m = null,
          v = null;
        function g() {
          if (!t.params.scrollbar.el || !t.scrollbar.el) return;
          const { scrollbar: e, rtlTranslate: n } = t,
            { dragEl: i, el: r } = e,
            a = t.params.scrollbar,
            o = t.params.loop ? t.progressLoop : t.progress;
          let s = u,
            l = (p - u) * o;
          (n
            ? ((l = -l),
              l > 0 ? ((s = u - l), (l = 0)) : -l + u > p && (s = p + l))
            : l < 0
              ? ((s = u + l), (l = 0))
              : l + u > p && (s = p - l),
            t.isHorizontal()
              ? ((i.style.transform = `translate3d(${l}px, 0, 0)`),
                (i.style.width = `${s}px`))
              : ((i.style.transform = `translate3d(0px, ${l}px, 0)`),
                (i.style.height = `${s}px`)),
            a.hide &&
              (clearTimeout(m),
              (r.style.opacity = 1),
              (m = setTimeout(() => {
                ((r.style.opacity = 0), (r.style.transitionDuration = "400ms"));
              }, 1e3))));
        }
        function y() {
          if (!t.params.scrollbar.el || !t.scrollbar.el) return;
          const { scrollbar: e } = t,
            { dragEl: n, el: i } = e;
          ((n.style.width = ""),
            (n.style.height = ""),
            (p = t.isHorizontal() ? i.offsetWidth : i.offsetHeight),
            (f =
              t.size /
              (t.virtualSize +
                t.params.slidesOffsetBefore -
                (t.params.centeredSlides ? t.snapGrid[0] : 0))),
            (u =
              "auto" === t.params.scrollbar.dragSize
                ? p * f
                : parseInt(t.params.scrollbar.dragSize, 10)),
            t.isHorizontal()
              ? (n.style.width = `${u}px`)
              : (n.style.height = `${u}px`),
            (i.style.display = f >= 1 ? "none" : ""),
            t.params.scrollbar.hide && (i.style.opacity = 0),
            t.params.watchOverflow &&
              t.enabled &&
              e.el.classList[t.isLocked ? "add" : "remove"](
                t.params.scrollbar.lockClass,
              ));
        }
        function w(e) {
          return t.isHorizontal() ? e.clientX : e.clientY;
        }
        function b(e) {
          const { scrollbar: n, rtlTranslate: i } = t,
            { el: a } = n;
          let o;
          ((o =
            (w(e) -
              (0, r.b)(a)[t.isHorizontal() ? "left" : "top"] -
              (null !== c ? c : u / 2)) /
            (p - u)),
            (o = Math.max(Math.min(o, 1), 0)),
            i && (o = 1 - o));
          const s =
            t.minTranslate() + (t.maxTranslate() - t.minTranslate()) * o;
          (t.updateProgress(s),
            t.setTranslate(s),
            t.updateActiveIndex(),
            t.updateSlidesClasses());
        }
        function E(e) {
          const n = t.params.scrollbar,
            { scrollbar: i, wrapperEl: r } = t,
            { el: a, dragEl: s } = i;
          ((h = !0),
            (c =
              e.target === s
                ? w(e) -
                  e.target.getBoundingClientRect()[
                    t.isHorizontal() ? "left" : "top"
                  ]
                : null),
            e.preventDefault(),
            e.stopPropagation(),
            (r.style.transitionDuration = "100ms"),
            (s.style.transitionDuration = "100ms"),
            b(e),
            clearTimeout(v),
            (a.style.transitionDuration = "0ms"),
            n.hide && (a.style.opacity = 1),
            t.params.cssMode &&
              (t.wrapperEl.style["scroll-snap-type"] = "none"),
            o("scrollbarDragStart", e));
        }
        function S(e) {
          const { scrollbar: n, wrapperEl: i } = t,
            { el: r, dragEl: a } = n;
          h &&
            (e.preventDefault && e.cancelable
              ? e.preventDefault()
              : (e.returnValue = !1),
            b(e),
            (i.style.transitionDuration = "0ms"),
            (r.style.transitionDuration = "0ms"),
            (a.style.transitionDuration = "0ms"),
            o("scrollbarDragMove", e));
        }
        function x(e) {
          const n = t.params.scrollbar,
            { scrollbar: i, wrapperEl: a } = t,
            { el: s } = i;
          h &&
            ((h = !1),
            t.params.cssMode &&
              ((t.wrapperEl.style["scroll-snap-type"] = ""),
              (a.style.transitionDuration = "")),
            n.hide &&
              (clearTimeout(v),
              (v = (0, r.n)(() => {
                ((s.style.opacity = 0), (s.style.transitionDuration = "400ms"));
              }, 1e3))),
            o("scrollbarDragEnd", e),
            n.snapOnRelease && t.slideToClosest());
        }
        function T(e) {
          const { scrollbar: n, params: i } = t,
            r = n.el;
          if (!r) return;
          const a = r,
            o = !!i.passiveListeners && { passive: !1, capture: !1 },
            l = !!i.passiveListeners && { passive: !0, capture: !1 };
          if (!a) return;
          const c = "on" === e ? "addEventListener" : "removeEventListener";
          (a[c]("pointerdown", E, o),
            s[c]("pointermove", S, o),
            s[c]("pointerup", x, l));
        }
        function L() {
          const { scrollbar: e, el: n } = t;
          t.params.scrollbar = l(
            t,
            t.originalParams.scrollbar,
            t.params.scrollbar,
            { el: "swiper-scrollbar" },
          );
          const i = t.params.scrollbar;
          if (!i.el) return;
          let a, o;
          if (
            ("string" == typeof i.el &&
              t.isElement &&
              (a = t.el.querySelector(i.el)),
            a || "string" != typeof i.el)
          )
            a || (a = i.el);
          else if (((a = s.querySelectorAll(i.el)), !a.length)) return;
          (t.params.uniqueNavElements &&
            "string" == typeof i.el &&
            a.length > 1 &&
            1 === n.querySelectorAll(i.el).length &&
            (a = n.querySelector(i.el)),
            a.length > 0 && (a = a[0]),
            a.classList.add(
              t.isHorizontal() ? i.horizontalClass : i.verticalClass,
            ),
            a &&
              ((o = a.querySelector(d(t.params.scrollbar.dragClass))),
              o ||
                ((o = (0, r.c)("div", t.params.scrollbar.dragClass)),
                a.append(o))),
            Object.assign(e, { el: a, dragEl: o }),
            i.draggable && t.params.scrollbar.el && t.scrollbar.el && T("on"),
            a &&
              a.classList[t.enabled ? "remove" : "add"](
                ...(0, r.i)(t.params.scrollbar.lockClass),
              ));
        }
        function C() {
          const e = t.params.scrollbar,
            n = t.scrollbar.el;
          (n &&
            n.classList.remove(
              ...(0, r.i)(
                t.isHorizontal() ? e.horizontalClass : e.verticalClass,
              ),
            ),
            t.params.scrollbar.el && t.scrollbar.el && T("off"));
        }
        (n({
          scrollbar: {
            el: null,
            dragSize: "auto",
            hide: !1,
            draggable: !1,
            snapOnRelease: !0,
            lockClass: "swiper-scrollbar-lock",
            dragClass: "swiper-scrollbar-drag",
            scrollbarDisabledClass: "swiper-scrollbar-disabled",
            horizontalClass: "swiper-scrollbar-horizontal",
            verticalClass: "swiper-scrollbar-vertical",
          },
        }),
          (t.scrollbar = { el: null, dragEl: null }),
          a("changeDirection", () => {
            if (!t.scrollbar || !t.scrollbar.el) return;
            const e = t.params.scrollbar;
            let { el: n } = t.scrollbar;
            ((n = (0, r.m)(n)),
              n.forEach((n) => {
                (n.classList.remove(e.horizontalClass, e.verticalClass),
                  n.classList.add(
                    t.isHorizontal() ? e.horizontalClass : e.verticalClass,
                  ));
              }));
          }),
          a("init", () => {
            !1 === t.params.scrollbar.enabled ? M() : (L(), y(), g());
          }),
          a("update resize observerUpdate lock unlock changeDirection", () => {
            y();
          }),
          a("setTranslate", () => {
            g();
          }),
          a("setTransition", (e, n) => {
            !(function (e) {
              t.params.scrollbar.el &&
                t.scrollbar.el &&
                (t.scrollbar.dragEl.style.transitionDuration = `${e}ms`);
            })(n);
          }),
          a("enable disable", () => {
            const { el: e } = t.scrollbar;
            e &&
              e.classList[t.enabled ? "remove" : "add"](
                ...(0, r.i)(t.params.scrollbar.lockClass),
              );
          }),
          a("destroy", () => {
            C();
          }));
        const M = () => {
          (t.el.classList.add(
            ...(0, r.i)(t.params.scrollbar.scrollbarDisabledClass),
          ),
            t.scrollbar.el &&
              t.scrollbar.el.classList.add(
                ...(0, r.i)(t.params.scrollbar.scrollbarDisabledClass),
              ),
            C());
        };
        Object.assign(t.scrollbar, {
          enable: () => {
            (t.el.classList.remove(
              ...(0, r.i)(t.params.scrollbar.scrollbarDisabledClass),
            ),
              t.scrollbar.el &&
                t.scrollbar.el.classList.remove(
                  ...(0, r.i)(t.params.scrollbar.scrollbarDisabledClass),
                ),
              L(),
              y(),
              g());
          },
          disable: M,
          updateSize: y,
          setTranslate: g,
          init: L,
          destroy: C,
        });
      }
      function f(e) {
        let { swiper: t, extendParams: n, on: i } = e;
        n({ parallax: { enabled: !1 } });
        const a =
            "[data-swiper-parallax], [data-swiper-parallax-x], [data-swiper-parallax-y], [data-swiper-parallax-opacity], [data-swiper-parallax-scale]",
          o = (e, n) => {
            const { rtl: i } = t,
              r = i ? -1 : 1,
              a = e.getAttribute("data-swiper-parallax") || "0";
            let o = e.getAttribute("data-swiper-parallax-x"),
              s = e.getAttribute("data-swiper-parallax-y");
            const l = e.getAttribute("data-swiper-parallax-scale"),
              c = e.getAttribute("data-swiper-parallax-opacity"),
              d = e.getAttribute("data-swiper-parallax-rotate");
            if (
              (o || s
                ? ((o = o || "0"), (s = s || "0"))
                : t.isHorizontal()
                  ? ((o = a), (s = "0"))
                  : ((s = a), (o = "0")),
              (o =
                o.indexOf("%") >= 0
                  ? parseInt(o, 10) * n * r + "%"
                  : o * n * r + "px"),
              (s =
                s.indexOf("%") >= 0 ? parseInt(s, 10) * n + "%" : s * n + "px"),
              null != c)
            ) {
              const t = c - (c - 1) * (1 - Math.abs(n));
              e.style.opacity = t;
            }
            let u = `translate3d(${o}, ${s}, 0px)`;
            if (null != l) {
              u += ` scale(${l - (l - 1) * (1 - Math.abs(n))})`;
            }
            if (d && null != d) {
              u += ` rotate(${d * n * -1}deg)`;
            }
            e.style.transform = u;
          },
          s = () => {
            const {
                el: e,
                slides: n,
                progress: i,
                snapGrid: s,
                isElement: l,
              } = t,
              c = (0, r.e)(e, a);
            (t.isElement && c.push(...(0, r.e)(t.hostEl, a)),
              c.forEach((e) => {
                o(e, i);
              }),
              n.forEach((e, n) => {
                let r = e.progress;
                (t.params.slidesPerGroup > 1 &&
                  "auto" !== t.params.slidesPerView &&
                  (r += Math.ceil(n / 2) - i * (s.length - 1)),
                  (r = Math.min(Math.max(r, -1), 1)),
                  e
                    .querySelectorAll(`${a}, [data-swiper-parallax-rotate]`)
                    .forEach((e) => {
                      o(e, r);
                    }));
              }));
          };
        (i("beforeInit", () => {
          t.params.parallax.enabled &&
            ((t.params.watchSlidesProgress = !0),
            (t.originalParams.watchSlidesProgress = !0));
        }),
          i("init", () => {
            t.params.parallax.enabled && s();
          }),
          i("setTranslate", () => {
            t.params.parallax.enabled && s();
          }),
          i("setTransition", (e, n) => {
            t.params.parallax.enabled &&
              (function (e) {
                void 0 === e && (e = t.params.speed);
                const { el: n, hostEl: i } = t,
                  r = [...n.querySelectorAll(a)];
                (t.isElement && r.push(...i.querySelectorAll(a)),
                  r.forEach((t) => {
                    let n =
                      parseInt(
                        t.getAttribute("data-swiper-parallax-duration"),
                        10,
                      ) || e;
                    (0 === e && (n = 0),
                      (t.style.transitionDuration = `${n}ms`));
                  }));
              })(n);
          }));
      }
      function h(e) {
        let { swiper: t, extendParams: n, on: a, emit: o } = e;
        const s = (0, i.a)();
        (n({
          zoom: {
            enabled: !1,
            limitToOriginalSize: !1,
            maxRatio: 3,
            minRatio: 1,
            toggle: !0,
            containerClass: "swiper-zoom-container",
            zoomedSlideClass: "swiper-slide-zoomed",
          },
        }),
          (t.zoom = { enabled: !1 }));
        let l,
          c,
          d = 1,
          u = !1;
        const p = [],
          f = {
            originX: 0,
            originY: 0,
            slideEl: void 0,
            slideWidth: void 0,
            slideHeight: void 0,
            imageEl: void 0,
            imageWrapEl: void 0,
            maxRatio: 3,
          },
          h = {
            isTouched: void 0,
            isMoved: void 0,
            currentX: void 0,
            currentY: void 0,
            minX: void 0,
            minY: void 0,
            maxX: void 0,
            maxY: void 0,
            width: void 0,
            height: void 0,
            startX: void 0,
            startY: void 0,
            touchesStart: {},
            touchesCurrent: {},
          },
          m = {
            x: void 0,
            y: void 0,
            prevPositionX: void 0,
            prevPositionY: void 0,
            prevTime: void 0,
          };
        let v,
          g = 1;
        function y() {
          if (p.length < 2) return 1;
          const e = p[0].pageX,
            t = p[0].pageY,
            n = p[1].pageX,
            i = p[1].pageY;
          return Math.sqrt((n - e) ** 2 + (i - t) ** 2);
        }
        function w() {
          const e = t.params.zoom,
            n = f.imageWrapEl.getAttribute("data-swiper-zoom") || e.maxRatio;
          if (e.limitToOriginalSize && f.imageEl && f.imageEl.naturalWidth) {
            const e = f.imageEl.naturalWidth / f.imageEl.offsetWidth;
            return Math.min(e, n);
          }
          return n;
        }
        function b(e) {
          const n = t.isElement ? "swiper-slide" : `.${t.params.slideClass}`;
          return (
            !!e.target.matches(n) ||
            t.slides.filter((t) => t.contains(e.target)).length > 0
          );
        }
        function E(e) {
          if (("mouse" === e.pointerType && p.splice(0, p.length), !b(e)))
            return;
          const n = t.params.zoom;
          if (((l = !1), (c = !1), p.push(e), !(p.length < 2))) {
            if (((l = !0), (f.scaleStart = y()), !f.slideEl)) {
              ((f.slideEl = e.target.closest(
                `.${t.params.slideClass}, swiper-slide`,
              )),
                f.slideEl || (f.slideEl = t.slides[t.activeIndex]));
              let i = f.slideEl.querySelector(`.${n.containerClass}`);
              if (
                (i &&
                  (i = i.querySelectorAll(
                    "picture, img, svg, canvas, .swiper-zoom-target",
                  )[0]),
                (f.imageEl = i),
                (f.imageWrapEl = i
                  ? (0, r.a)(f.imageEl, `.${n.containerClass}`)[0]
                  : void 0),
                !f.imageWrapEl)
              )
                return void (f.imageEl = void 0);
              f.maxRatio = w();
            }
            if (f.imageEl) {
              const [e, t] = (function () {
                if (p.length < 2) return { x: null, y: null };
                const e = f.imageEl.getBoundingClientRect();
                return [
                  (p[0].pageX +
                    (p[1].pageX - p[0].pageX) / 2 -
                    e.x -
                    s.scrollX) /
                    d,
                  (p[0].pageY +
                    (p[1].pageY - p[0].pageY) / 2 -
                    e.y -
                    s.scrollY) /
                    d,
                ];
              })();
              ((f.originX = e),
                (f.originY = t),
                (f.imageEl.style.transitionDuration = "0ms"));
            }
            u = !0;
          }
        }
        function S(e) {
          if (!b(e)) return;
          const n = t.params.zoom,
            i = t.zoom,
            r = p.findIndex((t) => t.pointerId === e.pointerId);
          (r >= 0 && (p[r] = e),
            p.length < 2 ||
              ((c = !0),
              (f.scaleMove = y()),
              f.imageEl &&
                ((i.scale = (f.scaleMove / f.scaleStart) * d),
                i.scale > f.maxRatio &&
                  (i.scale =
                    f.maxRatio - 1 + (i.scale - f.maxRatio + 1) ** 0.5),
                i.scale < n.minRatio &&
                  (i.scale =
                    n.minRatio + 1 - (n.minRatio - i.scale + 1) ** 0.5),
                (f.imageEl.style.transform = `translate3d(0,0,0) scale(${i.scale})`))));
        }
        function x(e) {
          if (!b(e)) return;
          if ("mouse" === e.pointerType && "pointerout" === e.type) return;
          const n = t.params.zoom,
            i = t.zoom,
            r = p.findIndex((t) => t.pointerId === e.pointerId);
          (r >= 0 && p.splice(r, 1),
            l &&
              c &&
              ((l = !1),
              (c = !1),
              f.imageEl &&
                ((i.scale = Math.max(
                  Math.min(i.scale, f.maxRatio),
                  n.minRatio,
                )),
                (f.imageEl.style.transitionDuration = `${t.params.speed}ms`),
                (f.imageEl.style.transform = `translate3d(0,0,0) scale(${i.scale})`),
                (d = i.scale),
                (u = !1),
                i.scale > 1 && f.slideEl
                  ? f.slideEl.classList.add(`${n.zoomedSlideClass}`)
                  : i.scale <= 1 &&
                    f.slideEl &&
                    f.slideEl.classList.remove(`${n.zoomedSlideClass}`),
                1 === i.scale &&
                  ((f.originX = 0), (f.originY = 0), (f.slideEl = void 0)))));
        }
        function T() {
          t.touchEventsData.preventTouchMoveFromPointerMove = !1;
        }
        function L(e) {
          if (
            !b(e) ||
            !(function (e) {
              const n = `.${t.params.zoom.containerClass}`;
              return (
                !!e.target.matches(n) ||
                [...t.hostEl.querySelectorAll(n)].filter((t) =>
                  t.contains(e.target),
                ).length > 0
              );
            })(e)
          )
            return;
          const n = t.zoom;
          if (!f.imageEl) return;
          if (!h.isTouched || !f.slideEl) return;
          h.isMoved ||
            ((h.width = f.imageEl.offsetWidth || f.imageEl.clientWidth),
            (h.height = f.imageEl.offsetHeight || f.imageEl.clientHeight),
            (h.startX = (0, r.j)(f.imageWrapEl, "x") || 0),
            (h.startY = (0, r.j)(f.imageWrapEl, "y") || 0),
            (f.slideWidth = f.slideEl.offsetWidth),
            (f.slideHeight = f.slideEl.offsetHeight),
            (f.imageWrapEl.style.transitionDuration = "0ms"));
          const i = h.width * n.scale,
            a = h.height * n.scale;
          ((h.minX = Math.min(f.slideWidth / 2 - i / 2, 0)),
            (h.maxX = -h.minX),
            (h.minY = Math.min(f.slideHeight / 2 - a / 2, 0)),
            (h.maxY = -h.minY),
            (h.touchesCurrent.x = p.length > 0 ? p[0].pageX : e.pageX),
            (h.touchesCurrent.y = p.length > 0 ? p[0].pageY : e.pageY));
          if (
            (Math.max(
              Math.abs(h.touchesCurrent.x - h.touchesStart.x),
              Math.abs(h.touchesCurrent.y - h.touchesStart.y),
            ) > 5 && (t.allowClick = !1),
            !h.isMoved && !u)
          ) {
            if (
              t.isHorizontal() &&
              ((Math.floor(h.minX) === Math.floor(h.startX) &&
                h.touchesCurrent.x < h.touchesStart.x) ||
                (Math.floor(h.maxX) === Math.floor(h.startX) &&
                  h.touchesCurrent.x > h.touchesStart.x))
            )
              return ((h.isTouched = !1), void T());
            if (
              !t.isHorizontal() &&
              ((Math.floor(h.minY) === Math.floor(h.startY) &&
                h.touchesCurrent.y < h.touchesStart.y) ||
                (Math.floor(h.maxY) === Math.floor(h.startY) &&
                  h.touchesCurrent.y > h.touchesStart.y))
            )
              return ((h.isTouched = !1), void T());
          }
          (e.cancelable && e.preventDefault(),
            e.stopPropagation(),
            clearTimeout(v),
            (t.touchEventsData.preventTouchMoveFromPointerMove = !0),
            (v = setTimeout(() => {
              T();
            })),
            (h.isMoved = !0));
          const o = (n.scale - d) / (f.maxRatio - t.params.zoom.minRatio),
            { originX: s, originY: l } = f;
          ((h.currentX =
            h.touchesCurrent.x -
            h.touchesStart.x +
            h.startX +
            o * (h.width - 2 * s)),
            (h.currentY =
              h.touchesCurrent.y -
              h.touchesStart.y +
              h.startY +
              o * (h.height - 2 * l)),
            h.currentX < h.minX &&
              (h.currentX = h.minX + 1 - (h.minX - h.currentX + 1) ** 0.8),
            h.currentX > h.maxX &&
              (h.currentX = h.maxX - 1 + (h.currentX - h.maxX + 1) ** 0.8),
            h.currentY < h.minY &&
              (h.currentY = h.minY + 1 - (h.minY - h.currentY + 1) ** 0.8),
            h.currentY > h.maxY &&
              (h.currentY = h.maxY - 1 + (h.currentY - h.maxY + 1) ** 0.8),
            m.prevPositionX || (m.prevPositionX = h.touchesCurrent.x),
            m.prevPositionY || (m.prevPositionY = h.touchesCurrent.y),
            m.prevTime || (m.prevTime = Date.now()),
            (m.x =
              (h.touchesCurrent.x - m.prevPositionX) /
              (Date.now() - m.prevTime) /
              2),
            (m.y =
              (h.touchesCurrent.y - m.prevPositionY) /
              (Date.now() - m.prevTime) /
              2),
            Math.abs(h.touchesCurrent.x - m.prevPositionX) < 2 && (m.x = 0),
            Math.abs(h.touchesCurrent.y - m.prevPositionY) < 2 && (m.y = 0),
            (m.prevPositionX = h.touchesCurrent.x),
            (m.prevPositionY = h.touchesCurrent.y),
            (m.prevTime = Date.now()),
            (f.imageWrapEl.style.transform = `translate3d(${h.currentX}px, ${h.currentY}px,0)`));
        }
        function C() {
          const e = t.zoom;
          f.slideEl &&
            t.activeIndex !== t.slides.indexOf(f.slideEl) &&
            (f.imageEl &&
              (f.imageEl.style.transform = "translate3d(0,0,0) scale(1)"),
            f.imageWrapEl &&
              (f.imageWrapEl.style.transform = "translate3d(0,0,0)"),
            f.slideEl.classList.remove(`${t.params.zoom.zoomedSlideClass}`),
            (e.scale = 1),
            (d = 1),
            (f.slideEl = void 0),
            (f.imageEl = void 0),
            (f.imageWrapEl = void 0),
            (f.originX = 0),
            (f.originY = 0));
        }
        function M(e) {
          const n = t.zoom,
            i = t.params.zoom;
          if (!f.slideEl) {
            (e &&
              e.target &&
              (f.slideEl = e.target.closest(
                `.${t.params.slideClass}, swiper-slide`,
              )),
              f.slideEl ||
                (t.params.virtual && t.params.virtual.enabled && t.virtual
                  ? (f.slideEl = (0, r.e)(
                      t.slidesEl,
                      `.${t.params.slideActiveClass}`,
                    )[0])
                  : (f.slideEl = t.slides[t.activeIndex])));
            let n = f.slideEl.querySelector(`.${i.containerClass}`);
            (n &&
              (n = n.querySelectorAll(
                "picture, img, svg, canvas, .swiper-zoom-target",
              )[0]),
              (f.imageEl = n),
              (f.imageWrapEl = n
                ? (0, r.a)(f.imageEl, `.${i.containerClass}`)[0]
                : void 0));
          }
          if (!f.imageEl || !f.imageWrapEl) return;
          let a, o, l, c, u, p, m, v, g, y, b, E, S, x, T, L, C, M;
          (t.params.cssMode &&
            ((t.wrapperEl.style.overflow = "hidden"),
            (t.wrapperEl.style.touchAction = "none")),
            f.slideEl.classList.add(`${i.zoomedSlideClass}`),
            void 0 === h.touchesStart.x && e
              ? ((a = e.pageX), (o = e.pageY))
              : ((a = h.touchesStart.x), (o = h.touchesStart.y)));
          const k = "number" == typeof e ? e : null;
          1 === d && k && ((a = void 0), (o = void 0));
          const _ = w();
          ((n.scale = k || _),
            (d = k || _),
            !e || (1 === d && k)
              ? ((m = 0), (v = 0))
              : ((C = f.slideEl.offsetWidth),
                (M = f.slideEl.offsetHeight),
                (l = (0, r.b)(f.slideEl).left + s.scrollX),
                (c = (0, r.b)(f.slideEl).top + s.scrollY),
                (u = l + C / 2 - a),
                (p = c + M / 2 - o),
                (g = f.imageEl.offsetWidth || f.imageEl.clientWidth),
                (y = f.imageEl.offsetHeight || f.imageEl.clientHeight),
                (b = g * n.scale),
                (E = y * n.scale),
                (S = Math.min(C / 2 - b / 2, 0)),
                (x = Math.min(M / 2 - E / 2, 0)),
                (T = -S),
                (L = -x),
                (m = u * n.scale),
                (v = p * n.scale),
                m < S && (m = S),
                m > T && (m = T),
                v < x && (v = x),
                v > L && (v = L)),
            k && 1 === n.scale && ((f.originX = 0), (f.originY = 0)),
            (f.imageWrapEl.style.transitionDuration = "300ms"),
            (f.imageWrapEl.style.transform = `translate3d(${m}px, ${v}px,0)`),
            (f.imageEl.style.transitionDuration = "300ms"),
            (f.imageEl.style.transform = `translate3d(0,0,0) scale(${n.scale})`));
        }
        function k() {
          const e = t.zoom,
            n = t.params.zoom;
          if (!f.slideEl) {
            t.params.virtual && t.params.virtual.enabled && t.virtual
              ? (f.slideEl = (0, r.e)(
                  t.slidesEl,
                  `.${t.params.slideActiveClass}`,
                )[0])
              : (f.slideEl = t.slides[t.activeIndex]);
            let e = f.slideEl.querySelector(`.${n.containerClass}`);
            (e &&
              (e = e.querySelectorAll(
                "picture, img, svg, canvas, .swiper-zoom-target",
              )[0]),
              (f.imageEl = e),
              (f.imageWrapEl = e
                ? (0, r.a)(f.imageEl, `.${n.containerClass}`)[0]
                : void 0));
          }
          f.imageEl &&
            f.imageWrapEl &&
            (t.params.cssMode &&
              ((t.wrapperEl.style.overflow = ""),
              (t.wrapperEl.style.touchAction = "")),
            (e.scale = 1),
            (d = 1),
            (f.imageWrapEl.style.transitionDuration = "300ms"),
            (f.imageWrapEl.style.transform = "translate3d(0,0,0)"),
            (f.imageEl.style.transitionDuration = "300ms"),
            (f.imageEl.style.transform = "translate3d(0,0,0) scale(1)"),
            f.slideEl.classList.remove(`${n.zoomedSlideClass}`),
            (f.slideEl = void 0),
            (f.originX = 0),
            (f.originY = 0));
        }
        function _(e) {
          const n = t.zoom;
          n.scale && 1 !== n.scale ? k() : M(e);
        }
        function A() {
          return {
            passiveListener: !!t.params.passiveListeners && {
              passive: !0,
              capture: !1,
            },
            activeListenerWithCapture: !t.params.passiveListeners || {
              passive: !1,
              capture: !0,
            },
          };
        }
        function P() {
          const e = t.zoom;
          if (e.enabled) return;
          e.enabled = !0;
          const { passiveListener: n, activeListenerWithCapture: i } = A();
          (t.wrapperEl.addEventListener("pointerdown", E, n),
            t.wrapperEl.addEventListener("pointermove", S, i),
            ["pointerup", "pointercancel", "pointerout"].forEach((e) => {
              t.wrapperEl.addEventListener(e, x, n);
            }),
            t.wrapperEl.addEventListener("pointermove", L, i));
        }
        function O() {
          const e = t.zoom;
          if (!e.enabled) return;
          e.enabled = !1;
          const { passiveListener: n, activeListenerWithCapture: i } = A();
          (t.wrapperEl.removeEventListener("pointerdown", E, n),
            t.wrapperEl.removeEventListener("pointermove", S, i),
            ["pointerup", "pointercancel", "pointerout"].forEach((e) => {
              t.wrapperEl.removeEventListener(e, x, n);
            }),
            t.wrapperEl.removeEventListener("pointermove", L, i));
        }
        (Object.defineProperty(t.zoom, "scale", {
          get: () => g,
          set(e) {
            if (g !== e) {
              const t = f.imageEl,
                n = f.slideEl;
              o("zoomChange", e, t, n);
            }
            g = e;
          },
        }),
          a("init", () => {
            t.params.zoom.enabled && P();
          }),
          a("destroy", () => {
            O();
          }),
          a("touchStart", (e, n) => {
            t.zoom.enabled &&
              (function (e) {
                const n = t.device;
                if (!f.imageEl) return;
                if (h.isTouched) return;
                (n.android && e.cancelable && e.preventDefault(),
                  (h.isTouched = !0));
                const i = p.length > 0 ? p[0] : e;
                ((h.touchesStart.x = i.pageX), (h.touchesStart.y = i.pageY));
              })(n);
          }),
          a("touchEnd", (e, n) => {
            t.zoom.enabled &&
              (function () {
                const e = t.zoom;
                if (!f.imageEl) return;
                if (!h.isTouched || !h.isMoved)
                  return ((h.isTouched = !1), void (h.isMoved = !1));
                ((h.isTouched = !1), (h.isMoved = !1));
                let n = 300,
                  i = 300;
                const r = m.x * n,
                  a = h.currentX + r,
                  o = m.y * i,
                  s = h.currentY + o;
                (0 !== m.x && (n = Math.abs((a - h.currentX) / m.x)),
                  0 !== m.y && (i = Math.abs((s - h.currentY) / m.y)));
                const l = Math.max(n, i);
                ((h.currentX = a), (h.currentY = s));
                const c = h.width * e.scale,
                  d = h.height * e.scale;
                ((h.minX = Math.min(f.slideWidth / 2 - c / 2, 0)),
                  (h.maxX = -h.minX),
                  (h.minY = Math.min(f.slideHeight / 2 - d / 2, 0)),
                  (h.maxY = -h.minY),
                  (h.currentX = Math.max(Math.min(h.currentX, h.maxX), h.minX)),
                  (h.currentY = Math.max(Math.min(h.currentY, h.maxY), h.minY)),
                  (f.imageWrapEl.style.transitionDuration = `${l}ms`),
                  (f.imageWrapEl.style.transform = `translate3d(${h.currentX}px, ${h.currentY}px,0)`));
              })();
          }),
          a("doubleTap", (e, n) => {
            !t.animating &&
              t.params.zoom.enabled &&
              t.zoom.enabled &&
              t.params.zoom.toggle &&
              _(n);
          }),
          a("transitionEnd", () => {
            t.zoom.enabled && t.params.zoom.enabled && C();
          }),
          a("slideChange", () => {
            t.zoom.enabled && t.params.zoom.enabled && t.params.cssMode && C();
          }),
          Object.assign(t.zoom, {
            enable: P,
            disable: O,
            in: M,
            out: k,
            toggle: _,
          }));
      }
      function m(e) {
        let { swiper: t, extendParams: n, on: i } = e;
        function a(e, t) {
          const n = (function () {
            let e, t, n;
            return (i, r) => {
              for (t = -1, e = i.length; e - t > 1; )
                ((n = (e + t) >> 1), i[n] <= r ? (t = n) : (e = n));
              return e;
            };
          })();
          let i, r;
          return (
            (this.x = e),
            (this.y = t),
            (this.lastIndex = e.length - 1),
            (this.interpolate = function (e) {
              return e
                ? ((r = n(this.x, e)),
                  (i = r - 1),
                  ((e - this.x[i]) * (this.y[r] - this.y[i])) /
                    (this.x[r] - this.x[i]) +
                    this.y[i])
                : 0;
            }),
            this
          );
        }
        function o() {
          t.controller.control &&
            t.controller.spline &&
            ((t.controller.spline = void 0), delete t.controller.spline);
        }
        (n({ controller: { control: void 0, inverse: !1, by: "slide" } }),
          (t.controller = { control: void 0 }),
          i("beforeInit", () => {
            if (
              "undefined" != typeof window &&
              ("string" == typeof t.params.controller.control ||
                t.params.controller.control instanceof HTMLElement)
            ) {
              const e = document.querySelector(t.params.controller.control);
              if (e && e.swiper) t.controller.control = e.swiper;
              else if (e) {
                const n = (i) => {
                  ((t.controller.control = i.detail[0]),
                    t.update(),
                    e.removeEventListener("init", n));
                };
                e.addEventListener("init", n);
              }
            } else t.controller.control = t.params.controller.control;
          }),
          i("update", () => {
            o();
          }),
          i("resize", () => {
            o();
          }),
          i("observerUpdate", () => {
            o();
          }),
          i("setTranslate", (e, n, i) => {
            t.controller.control &&
              !t.controller.control.destroyed &&
              t.controller.setTranslate(n, i);
          }),
          i("setTransition", (e, n, i) => {
            t.controller.control &&
              !t.controller.control.destroyed &&
              t.controller.setTransition(n, i);
          }),
          Object.assign(t.controller, {
            setTranslate: function (e, n) {
              const i = t.controller.control;
              let r, o;
              const s = t.constructor;
              function l(e) {
                if (e.destroyed) return;
                const n = t.rtlTranslate ? -t.translate : t.translate;
                ("slide" === t.params.controller.by &&
                  (!(function (e) {
                    t.controller.spline = t.params.loop
                      ? new a(t.slidesGrid, e.slidesGrid)
                      : new a(t.snapGrid, e.snapGrid);
                  })(e),
                  (o = -t.controller.spline.interpolate(-n))),
                  (o && "container" !== t.params.controller.by) ||
                    ((r =
                      (e.maxTranslate() - e.minTranslate()) /
                      (t.maxTranslate() - t.minTranslate())),
                    (!Number.isNaN(r) && Number.isFinite(r)) || (r = 1),
                    (o = (n - t.minTranslate()) * r + e.minTranslate())),
                  t.params.controller.inverse && (o = e.maxTranslate() - o),
                  e.updateProgress(o),
                  e.setTranslate(o, t),
                  e.updateActiveIndex(),
                  e.updateSlidesClasses());
              }
              if (Array.isArray(i))
                for (let e = 0; e < i.length; e += 1)
                  i[e] !== n && i[e] instanceof s && l(i[e]);
              else i instanceof s && n !== i && l(i);
            },
            setTransition: function (e, n) {
              const i = t.constructor,
                a = t.controller.control;
              let o;
              function s(n) {
                n.destroyed ||
                  (n.setTransition(e, t),
                  0 !== e &&
                    (n.transitionStart(),
                    n.params.autoHeight &&
                      (0, r.n)(() => {
                        n.updateAutoHeight();
                      }),
                    (0, r.k)(n.wrapperEl, () => {
                      a && n.transitionEnd();
                    })));
              }
              if (Array.isArray(a))
                for (o = 0; o < a.length; o += 1)
                  a[o] !== n && a[o] instanceof i && s(a[o]);
              else a instanceof i && n !== a && s(a);
            },
          }));
      }
      function v(e) {
        let { swiper: t, extendParams: n, on: a } = e;
        (n({
          a11y: {
            enabled: !0,
            notificationClass: "swiper-notification",
            prevSlideMessage: "Previous slide",
            nextSlideMessage: "Next slide",
            firstSlideMessage: "This is the first slide",
            lastSlideMessage: "This is the last slide",
            paginationBulletMessage: "Go to slide {{index}}",
            slideLabelMessage: "{{index}} / {{slidesLength}}",
            containerMessage: null,
            containerRoleDescriptionMessage: null,
            itemRoleDescriptionMessage: null,
            slideRole: "group",
            id: null,
          },
        }),
          (t.a11y = { clicked: !1 }));
        let o,
          s,
          l = null,
          c = new Date().getTime();
        function u(e) {
          const t = l;
          0 !== t.length && ((t.innerHTML = ""), (t.innerHTML = e));
        }
        function p(e) {
          (e = (0, r.m)(e)).forEach((e) => {
            e.setAttribute("tabIndex", "0");
          });
        }
        function f(e) {
          (e = (0, r.m)(e)).forEach((e) => {
            e.setAttribute("tabIndex", "-1");
          });
        }
        function h(e, t) {
          (e = (0, r.m)(e)).forEach((e) => {
            e.setAttribute("role", t);
          });
        }
        function m(e, t) {
          (e = (0, r.m)(e)).forEach((e) => {
            e.setAttribute("aria-roledescription", t);
          });
        }
        function v(e, t) {
          (e = (0, r.m)(e)).forEach((e) => {
            e.setAttribute("aria-label", t);
          });
        }
        function g(e) {
          (e = (0, r.m)(e)).forEach((e) => {
            e.setAttribute("aria-disabled", !0);
          });
        }
        function y(e) {
          (e = (0, r.m)(e)).forEach((e) => {
            e.setAttribute("aria-disabled", !1);
          });
        }
        function w(e) {
          if (13 !== e.keyCode && 32 !== e.keyCode) return;
          const n = t.params.a11y,
            i = e.target;
          if (
            !t.pagination ||
            !t.pagination.el ||
            (i !== t.pagination.el && !t.pagination.el.contains(e.target)) ||
            e.target.matches(d(t.params.pagination.bulletClass))
          ) {
            if (t.navigation && t.navigation.prevEl && t.navigation.nextEl) {
              const e = (0, r.m)(t.navigation.prevEl);
              ((0, r.m)(t.navigation.nextEl).includes(i) &&
                ((t.isEnd && !t.params.loop) || t.slideNext(),
                t.isEnd ? u(n.lastSlideMessage) : u(n.nextSlideMessage)),
                e.includes(i) &&
                  ((t.isBeginning && !t.params.loop) || t.slidePrev(),
                  t.isBeginning
                    ? u(n.firstSlideMessage)
                    : u(n.prevSlideMessage)));
            }
            t.pagination &&
              i.matches(d(t.params.pagination.bulletClass)) &&
              i.click();
          }
        }
        function b() {
          return (
            t.pagination && t.pagination.bullets && t.pagination.bullets.length
          );
        }
        function E() {
          return b() && t.params.pagination.clickable;
        }
        const S = (e, t, n) => {
            (p(e),
              "BUTTON" !== e.tagName &&
                (h(e, "button"), e.addEventListener("keydown", w)),
              v(e, n),
              (function (e, t) {
                (e = (0, r.m)(e)).forEach((e) => {
                  e.setAttribute("aria-controls", t);
                });
              })(e, t));
          },
          x = (e) => {
            (s && s !== e.target && !s.contains(e.target) && (o = !0),
              (t.a11y.clicked = !0));
          },
          T = () => {
            ((o = !1),
              requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                  t.destroyed || (t.a11y.clicked = !1);
                });
              }));
          },
          L = (e) => {
            c = new Date().getTime();
          },
          C = (e) => {
            if (t.a11y.clicked) return;
            if (new Date().getTime() - c < 100) return;
            const n = e.target.closest(`.${t.params.slideClass}, swiper-slide`);
            if (!n || !t.slides.includes(n)) return;
            s = n;
            const i = t.slides.indexOf(n) === t.activeIndex,
              r =
                t.params.watchSlidesProgress &&
                t.visibleSlides &&
                t.visibleSlides.includes(n);
            i ||
              r ||
              (e.sourceCapabilities && e.sourceCapabilities.firesTouchEvents) ||
              (t.isHorizontal() ? (t.el.scrollLeft = 0) : (t.el.scrollTop = 0),
              requestAnimationFrame(() => {
                o ||
                  (t.params.loop
                    ? t.slideToLoop(
                        parseInt(n.getAttribute("data-swiper-slide-index")),
                        0,
                      )
                    : t.slideTo(t.slides.indexOf(n), 0),
                  (o = !1));
              }));
          },
          M = () => {
            const e = t.params.a11y;
            (e.itemRoleDescriptionMessage &&
              m(t.slides, e.itemRoleDescriptionMessage),
              e.slideRole && h(t.slides, e.slideRole));
            const n = t.slides.length;
            e.slideLabelMessage &&
              t.slides.forEach((i, r) => {
                const a = t.params.loop
                  ? parseInt(i.getAttribute("data-swiper-slide-index"), 10)
                  : r;
                v(
                  i,
                  e.slideLabelMessage
                    .replace(/\{\{index\}\}/, a + 1)
                    .replace(/\{\{slidesLength\}\}/, n),
                );
              });
          },
          k = () => {
            const e = t.params.a11y;
            t.el.append(l);
            const n = t.el;
            (e.containerRoleDescriptionMessage &&
              m(n, e.containerRoleDescriptionMessage),
              e.containerMessage && v(n, e.containerMessage));
            const a = t.wrapperEl,
              o =
                e.id ||
                a.getAttribute("id") ||
                `swiper-wrapper-${((s = 16), void 0 === s && (s = 16), "x".repeat(s).replace(/x/g, () => Math.round(16 * Math.random()).toString(16)))}`;
            var s;
            const c =
              t.params.autoplay && t.params.autoplay.enabled ? "off" : "polite";
            var d, u;
            ((d = a),
              (u = o),
              (d = (0, r.m)(d)).forEach((e) => {
                e.setAttribute("id", u);
              }),
              (function (e, t) {
                (e = (0, r.m)(e)).forEach((e) => {
                  e.setAttribute("aria-live", t);
                });
              })(a, c),
              M());
            let { nextEl: p, prevEl: f } = t.navigation ? t.navigation : {};
            if (
              ((p = (0, r.m)(p)),
              (f = (0, r.m)(f)),
              p && p.forEach((t) => S(t, o, e.nextSlideMessage)),
              f && f.forEach((t) => S(t, o, e.prevSlideMessage)),
              E())
            ) {
              (0, r.m)(t.pagination.el).forEach((e) => {
                e.addEventListener("keydown", w);
              });
            }
            ((0, i.g)().addEventListener("visibilitychange", L),
              t.el.addEventListener("focus", C, !0),
              t.el.addEventListener("focus", C, !0),
              t.el.addEventListener("pointerdown", x, !0),
              t.el.addEventListener("pointerup", T, !0));
          };
        (a("beforeInit", () => {
          ((l = (0, r.c)("span", t.params.a11y.notificationClass)),
            l.setAttribute("aria-live", "assertive"),
            l.setAttribute("aria-atomic", "true"));
        }),
          a("afterInit", () => {
            t.params.a11y.enabled && k();
          }),
          a(
            "slidesLengthChange snapGridLengthChange slidesGridLengthChange",
            () => {
              t.params.a11y.enabled && M();
            },
          ),
          a("fromEdge toEdge afterInit lock unlock", () => {
            t.params.a11y.enabled &&
              (function () {
                if (t.params.loop || t.params.rewind || !t.navigation) return;
                const { nextEl: e, prevEl: n } = t.navigation;
                (n && (t.isBeginning ? (g(n), f(n)) : (y(n), p(n))),
                  e && (t.isEnd ? (g(e), f(e)) : (y(e), p(e))));
              })();
          }),
          a("paginationUpdate", () => {
            t.params.a11y.enabled &&
              (function () {
                const e = t.params.a11y;
                b() &&
                  t.pagination.bullets.forEach((n) => {
                    (t.params.pagination.clickable &&
                      (p(n),
                      t.params.pagination.renderBullet ||
                        (h(n, "button"),
                        v(
                          n,
                          e.paginationBulletMessage.replace(
                            /\{\{index\}\}/,
                            (0, r.h)(n) + 1,
                          ),
                        ))),
                      n.matches(d(t.params.pagination.bulletActiveClass))
                        ? n.setAttribute("aria-current", "true")
                        : n.removeAttribute("aria-current"));
                  });
              })();
          }),
          a("destroy", () => {
            t.params.a11y.enabled &&
              (function () {
                l && l.remove();
                let { nextEl: e, prevEl: n } = t.navigation ? t.navigation : {};
                ((e = (0, r.m)(e)),
                  (n = (0, r.m)(n)),
                  e && e.forEach((e) => e.removeEventListener("keydown", w)),
                  n && n.forEach((e) => e.removeEventListener("keydown", w)),
                  E() &&
                    (0, r.m)(t.pagination.el).forEach((e) => {
                      e.removeEventListener("keydown", w);
                    }));
                ((0, i.g)().removeEventListener("visibilitychange", L),
                  t.el &&
                    "string" != typeof t.el &&
                    (t.el.removeEventListener("focus", C, !0),
                    t.el.removeEventListener("pointerdown", x, !0),
                    t.el.removeEventListener("pointerup", T, !0)));
              })();
          }));
      }
      function g(e) {
        let { swiper: t, extendParams: n, on: r } = e;
        n({
          history: {
            enabled: !1,
            root: "",
            replaceState: !1,
            key: "slides",
            keepQuery: !1,
          },
        });
        let a = !1,
          o = {};
        const s = (e) =>
            e
              .toString()
              .replace(/\s+/g, "-")
              .replace(/[^\w-]+/g, "")
              .replace(/--+/g, "-")
              .replace(/^-+/, "")
              .replace(/-+$/, ""),
          l = (e) => {
            const t = (0, i.a)();
            let n;
            n = e ? new URL(e) : t.location;
            const r = n.pathname
                .slice(1)
                .split("/")
                .filter((e) => "" !== e),
              a = r.length;
            return { key: r[a - 2], value: r[a - 1] };
          },
          c = (e, n) => {
            const r = (0, i.a)();
            if (!a || !t.params.history.enabled) return;
            let o;
            o = t.params.url ? new URL(t.params.url) : r.location;
            const l =
              t.virtual && t.params.virtual.enabled
                ? t.slidesEl.querySelector(`[data-swiper-slide-index="${n}"]`)
                : t.slides[n];
            let c = s(l.getAttribute("data-history"));
            if (t.params.history.root.length > 0) {
              let n = t.params.history.root;
              ("/" === n[n.length - 1] && (n = n.slice(0, n.length - 1)),
                (c = `${n}/${e ? `${e}/` : ""}${c}`));
            } else o.pathname.includes(e) || (c = `${e ? `${e}/` : ""}${c}`);
            t.params.history.keepQuery && (c += o.search);
            const d = r.history.state;
            (d && d.value === c) ||
              (t.params.history.replaceState
                ? r.history.replaceState({ value: c }, null, c)
                : r.history.pushState({ value: c }, null, c));
          },
          d = (e, n, i) => {
            if (n)
              for (let r = 0, a = t.slides.length; r < a; r += 1) {
                const a = t.slides[r];
                if (s(a.getAttribute("data-history")) === n) {
                  const n = t.getSlideIndex(a);
                  t.slideTo(n, e, i);
                }
              }
            else t.slideTo(0, e, i);
          },
          u = () => {
            ((o = l(t.params.url)), d(t.params.speed, o.value, !1));
          };
        (r("init", () => {
          t.params.history.enabled &&
            (() => {
              const e = (0, i.a)();
              if (t.params.history) {
                if (!e.history || !e.history.pushState)
                  return (
                    (t.params.history.enabled = !1),
                    void (t.params.hashNavigation.enabled = !0)
                  );
                ((a = !0),
                  (o = l(t.params.url)),
                  o.key || o.value
                    ? (d(0, o.value, t.params.runCallbacksOnInit),
                      t.params.history.replaceState ||
                        e.addEventListener("popstate", u))
                    : t.params.history.replaceState ||
                      e.addEventListener("popstate", u));
              }
            })();
        }),
          r("destroy", () => {
            t.params.history.enabled &&
              (() => {
                const e = (0, i.a)();
                t.params.history.replaceState ||
                  e.removeEventListener("popstate", u);
              })();
          }),
          r("transitionEnd _freeModeNoMomentumRelease", () => {
            a && c(t.params.history.key, t.activeIndex);
          }),
          r("slideChange", () => {
            a && t.params.cssMode && c(t.params.history.key, t.activeIndex);
          }));
      }
      function y(e) {
        let { swiper: t, extendParams: n, emit: a, on: o } = e,
          s = !1;
        const l = (0, i.g)(),
          c = (0, i.a)();
        n({
          hashNavigation: {
            enabled: !1,
            replaceState: !1,
            watchState: !1,
            getSlideIndex(e, n) {
              if (t.virtual && t.params.virtual.enabled) {
                const e = t.slides.filter(
                  (e) => e.getAttribute("data-hash") === n,
                )[0];
                if (!e) return 0;
                return parseInt(e.getAttribute("data-swiper-slide-index"), 10);
              }
              return t.getSlideIndex(
                (0, r.e)(
                  t.slidesEl,
                  `.${t.params.slideClass}[data-hash="${n}"], swiper-slide[data-hash="${n}"]`,
                )[0],
              );
            },
          },
        });
        const d = () => {
            a("hashChange");
            const e = l.location.hash.replace("#", ""),
              n =
                t.virtual && t.params.virtual.enabled
                  ? t.slidesEl.querySelector(
                      `[data-swiper-slide-index="${t.activeIndex}"]`,
                    )
                  : t.slides[t.activeIndex];
            if (e !== (n ? n.getAttribute("data-hash") : "")) {
              const n = t.params.hashNavigation.getSlideIndex(t, e);
              if (void 0 === n || Number.isNaN(n)) return;
              t.slideTo(n);
            }
          },
          u = () => {
            if (!s || !t.params.hashNavigation.enabled) return;
            const e =
                t.virtual && t.params.virtual.enabled
                  ? t.slidesEl.querySelector(
                      `[data-swiper-slide-index="${t.activeIndex}"]`,
                    )
                  : t.slides[t.activeIndex],
              n = e
                ? e.getAttribute("data-hash") || e.getAttribute("data-history")
                : "";
            t.params.hashNavigation.replaceState &&
            c.history &&
            c.history.replaceState
              ? (c.history.replaceState(null, null, `#${n}` || ""),
                a("hashSet"))
              : ((l.location.hash = n || ""), a("hashSet"));
          };
        (o("init", () => {
          t.params.hashNavigation.enabled &&
            (() => {
              if (
                !t.params.hashNavigation.enabled ||
                (t.params.history && t.params.history.enabled)
              )
                return;
              s = !0;
              const e = l.location.hash.replace("#", "");
              if (e) {
                const n = 0,
                  i = t.params.hashNavigation.getSlideIndex(t, e);
                t.slideTo(i || 0, n, t.params.runCallbacksOnInit, !0);
              }
              t.params.hashNavigation.watchState &&
                c.addEventListener("hashchange", d);
            })();
        }),
          o("destroy", () => {
            t.params.hashNavigation.enabled &&
              t.params.hashNavigation.watchState &&
              c.removeEventListener("hashchange", d);
          }),
          o("transitionEnd _freeModeNoMomentumRelease", () => {
            s && u();
          }),
          o("slideChange", () => {
            s && t.params.cssMode && u();
          }));
      }
      function w(e) {
        let t,
          n,
          { swiper: r, extendParams: a, on: o, emit: s, params: l } = e;
        ((r.autoplay = { running: !1, paused: !1, timeLeft: 0 }),
          a({
            autoplay: {
              enabled: !1,
              delay: 3e3,
              waitForTransition: !0,
              disableOnInteraction: !1,
              stopOnLastSlide: !1,
              reverseDirection: !1,
              pauseOnMouseEnter: !1,
            },
          }));
        let c,
          d,
          u,
          p,
          f,
          h,
          m,
          v,
          g = l && l.autoplay ? l.autoplay.delay : 3e3,
          y = l && l.autoplay ? l.autoplay.delay : 3e3,
          w = new Date().getTime();
        function b(e) {
          r &&
            !r.destroyed &&
            r.wrapperEl &&
            e.target === r.wrapperEl &&
            (r.wrapperEl.removeEventListener("transitionend", b),
            v || (e.detail && e.detail.bySwiperTouchMove) || C());
        }
        const E = () => {
            if (r.destroyed || !r.autoplay.running) return;
            r.autoplay.paused ? (d = !0) : d && ((y = c), (d = !1));
            const e = r.autoplay.paused ? c : w + y - new Date().getTime();
            ((r.autoplay.timeLeft = e),
              s("autoplayTimeLeft", e, e / g),
              (n = requestAnimationFrame(() => {
                E();
              })));
          },
          S = (e) => {
            if (r.destroyed || !r.autoplay.running) return;
            (cancelAnimationFrame(n), E());
            let i = void 0 === e ? r.params.autoplay.delay : e;
            ((g = r.params.autoplay.delay), (y = r.params.autoplay.delay));
            const a = (() => {
              let e;
              if (
                ((e =
                  r.virtual && r.params.virtual.enabled
                    ? r.slides.filter((e) =>
                        e.classList.contains("swiper-slide-active"),
                      )[0]
                    : r.slides[r.activeIndex]),
                !e)
              )
                return;
              return parseInt(e.getAttribute("data-swiper-autoplay"), 10);
            })();
            (!Number.isNaN(a) &&
              a > 0 &&
              void 0 === e &&
              ((i = a), (g = a), (y = a)),
              (c = i));
            const o = r.params.speed,
              l = () => {
                r &&
                  !r.destroyed &&
                  (r.params.autoplay.reverseDirection
                    ? !r.isBeginning || r.params.loop || r.params.rewind
                      ? (r.slidePrev(o, !0, !0), s("autoplay"))
                      : r.params.autoplay.stopOnLastSlide ||
                        (r.slideTo(r.slides.length - 1, o, !0, !0),
                        s("autoplay"))
                    : !r.isEnd || r.params.loop || r.params.rewind
                      ? (r.slideNext(o, !0, !0), s("autoplay"))
                      : r.params.autoplay.stopOnLastSlide ||
                        (r.slideTo(0, o, !0, !0), s("autoplay")),
                  r.params.cssMode &&
                    ((w = new Date().getTime()),
                    requestAnimationFrame(() => {
                      S();
                    })));
              };
            return (
              i > 0
                ? (clearTimeout(t),
                  (t = setTimeout(() => {
                    l();
                  }, i)))
                : requestAnimationFrame(() => {
                    l();
                  }),
              i
            );
          },
          x = () => {
            ((w = new Date().getTime()),
              (r.autoplay.running = !0),
              S(),
              s("autoplayStart"));
          },
          T = () => {
            ((r.autoplay.running = !1),
              clearTimeout(t),
              cancelAnimationFrame(n),
              s("autoplayStop"));
          },
          L = (e, n) => {
            if (r.destroyed || !r.autoplay.running) return;
            (clearTimeout(t), e || (m = !0));
            const i = () => {
              (s("autoplayPause"),
                r.params.autoplay.waitForTransition
                  ? r.wrapperEl.addEventListener("transitionend", b)
                  : C());
            };
            if (((r.autoplay.paused = !0), n))
              return (h && (c = r.params.autoplay.delay), (h = !1), void i());
            const a = c || r.params.autoplay.delay;
            ((c = a - (new Date().getTime() - w)),
              (r.isEnd && c < 0 && !r.params.loop) || (c < 0 && (c = 0), i()));
          },
          C = () => {
            (r.isEnd && c < 0 && !r.params.loop) ||
              r.destroyed ||
              !r.autoplay.running ||
              ((w = new Date().getTime()),
              m ? ((m = !1), S(c)) : S(),
              (r.autoplay.paused = !1),
              s("autoplayResume"));
          },
          M = () => {
            if (r.destroyed || !r.autoplay.running) return;
            const e = (0, i.g)();
            ("hidden" === e.visibilityState && ((m = !0), L(!0)),
              "visible" === e.visibilityState && C());
          },
          k = (e) => {
            "mouse" === e.pointerType &&
              ((m = !0), (v = !0), r.animating || r.autoplay.paused || L(!0));
          },
          _ = (e) => {
            "mouse" === e.pointerType && ((v = !1), r.autoplay.paused && C());
          };
        (o("init", () => {
          r.params.autoplay.enabled &&
            (r.params.autoplay.pauseOnMouseEnter &&
              (r.el.addEventListener("pointerenter", k),
              r.el.addEventListener("pointerleave", _)),
            (0, i.g)().addEventListener("visibilitychange", M),
            x());
        }),
          o("destroy", () => {
            (r.el &&
              "string" != typeof r.el &&
              (r.el.removeEventListener("pointerenter", k),
              r.el.removeEventListener("pointerleave", _)),
              (0, i.g)().removeEventListener("visibilitychange", M),
              r.autoplay.running && T());
          }),
          o("_freeModeStaticRelease", () => {
            (p || m) && C();
          }),
          o("_freeModeNoMomentumRelease", () => {
            r.params.autoplay.disableOnInteraction ? T() : L(!0, !0);
          }),
          o("beforeTransitionStart", (e, t, n) => {
            !r.destroyed &&
              r.autoplay.running &&
              (n || !r.params.autoplay.disableOnInteraction ? L(!0, !0) : T());
          }),
          o("sliderFirstMove", () => {
            !r.destroyed &&
              r.autoplay.running &&
              (r.params.autoplay.disableOnInteraction
                ? T()
                : ((u = !0),
                  (p = !1),
                  (m = !1),
                  (f = setTimeout(() => {
                    ((m = !0), (p = !0), L(!0));
                  }, 200))));
          }),
          o("touchEnd", () => {
            if (!r.destroyed && r.autoplay.running && u) {
              if (
                (clearTimeout(f),
                clearTimeout(t),
                r.params.autoplay.disableOnInteraction)
              )
                return ((p = !1), void (u = !1));
              (p && r.params.cssMode && C(), (p = !1), (u = !1));
            }
          }),
          o("slideChange", () => {
            !r.destroyed && r.autoplay.running && (h = !0);
          }),
          Object.assign(r.autoplay, {
            start: x,
            stop: T,
            pause: L,
            resume: C,
          }));
      }
      function b(e) {
        let { swiper: t, extendParams: n, on: a } = e;
        n({
          thumbs: {
            swiper: null,
            multipleActiveThumbs: !0,
            autoScrollOffset: 0,
            slideThumbActiveClass: "swiper-slide-thumb-active",
            thumbsContainerClass: "swiper-thumbs",
          },
        });
        let o = !1,
          s = !1;
        function l() {
          const e = t.thumbs.swiper;
          if (!e || e.destroyed) return;
          const n = e.clickedIndex,
            i = e.clickedSlide;
          if (i && i.classList.contains(t.params.thumbs.slideThumbActiveClass))
            return;
          if (null == n) return;
          let r;
          ((r = e.params.loop
            ? parseInt(
                e.clickedSlide.getAttribute("data-swiper-slide-index"),
                10,
              )
            : n),
            t.params.loop ? t.slideToLoop(r) : t.slideTo(r));
        }
        function c() {
          const { thumbs: e } = t.params;
          if (o) return !1;
          o = !0;
          const n = t.constructor;
          if (e.swiper instanceof n)
            ((t.thumbs.swiper = e.swiper),
              Object.assign(t.thumbs.swiper.originalParams, {
                watchSlidesProgress: !0,
                slideToClickedSlide: !1,
              }),
              Object.assign(t.thumbs.swiper.params, {
                watchSlidesProgress: !0,
                slideToClickedSlide: !1,
              }),
              t.thumbs.swiper.update());
          else if ((0, r.l)(e.swiper)) {
            const i = Object.assign({}, e.swiper);
            (Object.assign(i, {
              watchSlidesProgress: !0,
              slideToClickedSlide: !1,
            }),
              (t.thumbs.swiper = new n(i)),
              (s = !0));
          }
          return (
            t.thumbs.swiper.el.classList.add(
              t.params.thumbs.thumbsContainerClass,
            ),
            t.thumbs.swiper.on("tap", l),
            !0
          );
        }
        function d(e) {
          const n = t.thumbs.swiper;
          if (!n || n.destroyed) return;
          const i =
            "auto" === n.params.slidesPerView
              ? n.slidesPerViewDynamic()
              : n.params.slidesPerView;
          let a = 1;
          const o = t.params.thumbs.slideThumbActiveClass;
          if (
            (t.params.slidesPerView > 1 &&
              !t.params.centeredSlides &&
              (a = t.params.slidesPerView),
            t.params.thumbs.multipleActiveThumbs || (a = 1),
            (a = Math.floor(a)),
            n.slides.forEach((e) => e.classList.remove(o)),
            n.params.loop || (n.params.virtual && n.params.virtual.enabled))
          )
            for (let e = 0; e < a; e += 1)
              (0, r.e)(
                n.slidesEl,
                `[data-swiper-slide-index="${t.realIndex + e}"]`,
              ).forEach((e) => {
                e.classList.add(o);
              });
          else
            for (let e = 0; e < a; e += 1)
              n.slides[t.realIndex + e] &&
                n.slides[t.realIndex + e].classList.add(o);
          const s = t.params.thumbs.autoScrollOffset,
            l = s && !n.params.loop;
          if (t.realIndex !== n.realIndex || l) {
            const r = n.activeIndex;
            let a, o;
            if (n.params.loop) {
              const e = n.slides.filter(
                (e) =>
                  e.getAttribute("data-swiper-slide-index") ===
                  `${t.realIndex}`,
              )[0];
              ((a = n.slides.indexOf(e)),
                (o = t.activeIndex > t.previousIndex ? "next" : "prev"));
            } else
              ((a = t.realIndex), (o = a > t.previousIndex ? "next" : "prev"));
            (l && (a += "next" === o ? s : -1 * s),
              n.visibleSlidesIndexes &&
                n.visibleSlidesIndexes.indexOf(a) < 0 &&
                (n.params.centeredSlides
                  ? (a =
                      a > r
                        ? a - Math.floor(i / 2) + 1
                        : a + Math.floor(i / 2) - 1)
                  : a > r && n.params.slidesPerGroup,
                n.slideTo(a, e ? 0 : void 0)));
          }
        }
        ((t.thumbs = { swiper: null }),
          a("beforeInit", () => {
            const { thumbs: e } = t.params;
            if (e && e.swiper)
              if (
                "string" == typeof e.swiper ||
                e.swiper instanceof HTMLElement
              ) {
                const n = (0, i.g)(),
                  r = () => {
                    const i =
                      "string" == typeof e.swiper
                        ? n.querySelector(e.swiper)
                        : e.swiper;
                    if (i && i.swiper) ((e.swiper = i.swiper), c(), d(!0));
                    else if (i) {
                      const n = (r) => {
                        ((e.swiper = r.detail[0]),
                          i.removeEventListener("init", n),
                          c(),
                          d(!0),
                          e.swiper.update(),
                          t.update());
                      };
                      i.addEventListener("init", n);
                    }
                    return i;
                  },
                  a = () => {
                    if (t.destroyed) return;
                    r() || requestAnimationFrame(a);
                  };
                requestAnimationFrame(a);
              } else (c(), d(!0));
          }),
          a("slideChange update resize observerUpdate", () => {
            d();
          }),
          a("setTransition", (e, n) => {
            const i = t.thumbs.swiper;
            i && !i.destroyed && i.setTransition(n);
          }),
          a("beforeDestroy", () => {
            const e = t.thumbs.swiper;
            e && !e.destroyed && s && e.destroy();
          }),
          Object.assign(t.thumbs, { init: c, update: d }));
      }
      function E(e) {
        let { swiper: t, extendParams: n, emit: i, once: a } = e;
        (n({
          freeMode: {
            enabled: !1,
            momentum: !0,
            momentumRatio: 1,
            momentumBounce: !0,
            momentumBounceRatio: 1,
            momentumVelocityRatio: 1,
            sticky: !1,
            minimumVelocity: 0.02,
          },
        }),
          Object.assign(t, {
            freeMode: {
              onTouchStart: function () {
                if (t.params.cssMode) return;
                const e = t.getTranslate();
                (t.setTranslate(e),
                  t.setTransition(0),
                  (t.touchEventsData.velocities.length = 0),
                  t.freeMode.onTouchEnd({
                    currentPos: t.rtl ? t.translate : -t.translate,
                  }));
              },
              onTouchMove: function () {
                if (t.params.cssMode) return;
                const { touchEventsData: e, touches: n } = t;
                (0 === e.velocities.length &&
                  e.velocities.push({
                    position: n[t.isHorizontal() ? "startX" : "startY"],
                    time: e.touchStartTime,
                  }),
                  e.velocities.push({
                    position: n[t.isHorizontal() ? "currentX" : "currentY"],
                    time: (0, r.d)(),
                  }));
              },
              onTouchEnd: function (e) {
                let { currentPos: n } = e;
                if (t.params.cssMode) return;
                const {
                    params: o,
                    wrapperEl: s,
                    rtlTranslate: l,
                    snapGrid: c,
                    touchEventsData: d,
                  } = t,
                  u = (0, r.d)() - d.touchStartTime;
                if (n < -t.minTranslate()) t.slideTo(t.activeIndex);
                else if (n > -t.maxTranslate())
                  t.slides.length < c.length
                    ? t.slideTo(c.length - 1)
                    : t.slideTo(t.slides.length - 1);
                else {
                  if (o.freeMode.momentum) {
                    if (d.velocities.length > 1) {
                      const e = d.velocities.pop(),
                        n = d.velocities.pop(),
                        i = e.position - n.position,
                        a = e.time - n.time;
                      ((t.velocity = i / a),
                        (t.velocity /= 2),
                        Math.abs(t.velocity) < o.freeMode.minimumVelocity &&
                          (t.velocity = 0),
                        (a > 150 || (0, r.d)() - e.time > 300) &&
                          (t.velocity = 0));
                    } else t.velocity = 0;
                    ((t.velocity *= o.freeMode.momentumVelocityRatio),
                      (d.velocities.length = 0));
                    let e = 1e3 * o.freeMode.momentumRatio;
                    const n = t.velocity * e;
                    let u = t.translate + n;
                    l && (u = -u);
                    let p,
                      f = !1;
                    const h =
                      20 *
                      Math.abs(t.velocity) *
                      o.freeMode.momentumBounceRatio;
                    let m;
                    if (u < t.maxTranslate())
                      (o.freeMode.momentumBounce
                        ? (u + t.maxTranslate() < -h &&
                            (u = t.maxTranslate() - h),
                          (p = t.maxTranslate()),
                          (f = !0),
                          (d.allowMomentumBounce = !0))
                        : (u = t.maxTranslate()),
                        o.loop && o.centeredSlides && (m = !0));
                    else if (u > t.minTranslate())
                      (o.freeMode.momentumBounce
                        ? (u - t.minTranslate() > h &&
                            (u = t.minTranslate() + h),
                          (p = t.minTranslate()),
                          (f = !0),
                          (d.allowMomentumBounce = !0))
                        : (u = t.minTranslate()),
                        o.loop && o.centeredSlides && (m = !0));
                    else if (o.freeMode.sticky) {
                      let e;
                      for (let t = 0; t < c.length; t += 1)
                        if (c[t] > -u) {
                          e = t;
                          break;
                        }
                      ((u =
                        Math.abs(c[e] - u) < Math.abs(c[e - 1] - u) ||
                        "next" === t.swipeDirection
                          ? c[e]
                          : c[e - 1]),
                        (u = -u));
                    }
                    if (
                      (m &&
                        a("transitionEnd", () => {
                          t.loopFix();
                        }),
                      0 !== t.velocity)
                    ) {
                      if (
                        ((e = l
                          ? Math.abs((-u - t.translate) / t.velocity)
                          : Math.abs((u - t.translate) / t.velocity)),
                        o.freeMode.sticky)
                      ) {
                        const n = Math.abs((l ? -u : u) - t.translate),
                          i = t.slidesSizesGrid[t.activeIndex];
                        e =
                          n < i
                            ? o.speed
                            : n < 2 * i
                              ? 1.5 * o.speed
                              : 2.5 * o.speed;
                      }
                    } else if (o.freeMode.sticky)
                      return void t.slideToClosest();
                    (o.freeMode.momentumBounce && f
                      ? (t.updateProgress(p),
                        t.setTransition(e),
                        t.setTranslate(u),
                        t.transitionStart(!0, t.swipeDirection),
                        (t.animating = !0),
                        (0, r.k)(s, () => {
                          t &&
                            !t.destroyed &&
                            d.allowMomentumBounce &&
                            (i("momentumBounce"),
                            t.setTransition(o.speed),
                            setTimeout(() => {
                              (t.setTranslate(p),
                                (0, r.k)(s, () => {
                                  t && !t.destroyed && t.transitionEnd();
                                }));
                            }, 0));
                        }))
                      : t.velocity
                        ? (i("_freeModeNoMomentumRelease"),
                          t.updateProgress(u),
                          t.setTransition(e),
                          t.setTranslate(u),
                          t.transitionStart(!0, t.swipeDirection),
                          t.animating ||
                            ((t.animating = !0),
                            (0, r.k)(s, () => {
                              t && !t.destroyed && t.transitionEnd();
                            })))
                        : t.updateProgress(u),
                      t.updateActiveIndex(),
                      t.updateSlidesClasses());
                  } else {
                    if (o.freeMode.sticky) return void t.slideToClosest();
                    o.freeMode && i("_freeModeNoMomentumRelease");
                  }
                  (!o.freeMode.momentum || u >= o.longSwipesMs) &&
                    (i("_freeModeStaticRelease"),
                    t.updateProgress(),
                    t.updateActiveIndex(),
                    t.updateSlidesClasses());
                }
              },
            },
          }));
      }
      function S(e) {
        let t,
          n,
          i,
          r,
          { swiper: a, extendParams: o, on: s } = e;
        o({ grid: { rows: 1, fill: "column" } });
        const l = () => {
          let e = a.params.spaceBetween;
          return (
            "string" == typeof e && e.indexOf("%") >= 0
              ? (e = (parseFloat(e.replace("%", "")) / 100) * a.size)
              : "string" == typeof e && (e = parseFloat(e)),
            e
          );
        };
        (s("init", () => {
          r = a.params.grid && a.params.grid.rows > 1;
        }),
          s("update", () => {
            const { params: e, el: t } = a,
              n = e.grid && e.grid.rows > 1;
            (r && !n
              ? (t.classList.remove(
                  `${e.containerModifierClass}grid`,
                  `${e.containerModifierClass}grid-column`,
                ),
                (i = 1),
                a.emitContainerClasses())
              : !r &&
                n &&
                (t.classList.add(`${e.containerModifierClass}grid`),
                "column" === e.grid.fill &&
                  t.classList.add(`${e.containerModifierClass}grid-column`),
                a.emitContainerClasses()),
              (r = n));
          }),
          (a.grid = {
            initSlides: (e) => {
              const { slidesPerView: r } = a.params,
                { rows: o, fill: s } = a.params.grid,
                l =
                  a.virtual && a.params.virtual.enabled
                    ? a.virtual.slides.length
                    : e.length;
              ((i = Math.floor(l / o)),
                (t = Math.floor(l / o) === l / o ? l : Math.ceil(l / o) * o),
                "auto" !== r && "row" === s && (t = Math.max(t, r * o)),
                (n = t / o));
            },
            unsetSlides: () => {
              a.slides &&
                a.slides.forEach((e) => {
                  e.swiperSlideGridSet &&
                    ((e.style.height = ""),
                    (e.style[a.getDirectionLabel("margin-top")] = ""));
                });
            },
            updateSlide: (e, r, o) => {
              const { slidesPerGroup: s } = a.params,
                c = l(),
                { rows: d, fill: u } = a.params.grid,
                p =
                  a.virtual && a.params.virtual.enabled
                    ? a.virtual.slides.length
                    : o.length;
              let f, h, m;
              if ("row" === u && s > 1) {
                const n = Math.floor(e / (s * d)),
                  i = e - d * s * n,
                  a = 0 === n ? s : Math.min(Math.ceil((p - n * d * s) / d), s);
                ((m = Math.floor(i / a)),
                  (h = i - m * a + n * s),
                  (f = h + (m * t) / d),
                  (r.style.order = f));
              } else
                "column" === u
                  ? ((h = Math.floor(e / d)),
                    (m = e - h * d),
                    (h > i || (h === i && m === d - 1)) &&
                      ((m += 1), m >= d && ((m = 0), (h += 1))))
                  : ((m = Math.floor(e / n)), (h = e - m * n));
              ((r.row = m),
                (r.column = h),
                (r.style.height = `calc((100% - ${(d - 1) * c}px) / ${d})`),
                (r.style[a.getDirectionLabel("margin-top")] =
                  0 !== m ? c && `${c}px` : ""),
                (r.swiperSlideGridSet = !0));
            },
            updateWrapperSize: (e, n) => {
              const { centeredSlides: i, roundLengths: r } = a.params,
                o = l(),
                { rows: s } = a.params.grid;
              if (
                ((a.virtualSize = (e + o) * t),
                (a.virtualSize = Math.ceil(a.virtualSize / s) - o),
                a.params.cssMode ||
                  (a.wrapperEl.style[a.getDirectionLabel("width")] =
                    `${a.virtualSize + o}px`),
                i)
              ) {
                const e = [];
                for (let t = 0; t < n.length; t += 1) {
                  let i = n[t];
                  (r && (i = Math.floor(i)),
                    n[t] < a.virtualSize + n[0] && e.push(i));
                }
                (n.splice(0, n.length), n.push(...e));
              }
            },
          }));
      }
      function x(e) {
        const t = this,
          { params: n, slidesEl: i } = t;
        n.loop && t.loopDestroy();
        const r = (e) => {
          if ("string" == typeof e) {
            const t = document.createElement("div");
            ((t.innerHTML = e), i.append(t.children[0]), (t.innerHTML = ""));
          } else i.append(e);
        };
        if ("object" == typeof e && "length" in e)
          for (let t = 0; t < e.length; t += 1) e[t] && r(e[t]);
        else r(e);
        (t.recalcSlides(),
          n.loop && t.loopCreate(),
          (n.observer && !t.isElement) || t.update());
      }
      function T(e) {
        const t = this,
          { params: n, activeIndex: i, slidesEl: r } = t;
        n.loop && t.loopDestroy();
        let a = i + 1;
        const o = (e) => {
          if ("string" == typeof e) {
            const t = document.createElement("div");
            ((t.innerHTML = e), r.prepend(t.children[0]), (t.innerHTML = ""));
          } else r.prepend(e);
        };
        if ("object" == typeof e && "length" in e) {
          for (let t = 0; t < e.length; t += 1) e[t] && o(e[t]);
          a = i + e.length;
        } else o(e);
        (t.recalcSlides(),
          n.loop && t.loopCreate(),
          (n.observer && !t.isElement) || t.update(),
          t.slideTo(a, 0, !1));
      }
      function L(e, t) {
        const n = this,
          { params: i, activeIndex: r, slidesEl: a } = n;
        let o = r;
        i.loop && ((o -= n.loopedSlides), n.loopDestroy(), n.recalcSlides());
        const s = n.slides.length;
        if (e <= 0) return void n.prependSlide(t);
        if (e >= s) return void n.appendSlide(t);
        let l = o > e ? o + 1 : o;
        const c = [];
        for (let t = s - 1; t >= e; t -= 1) {
          const e = n.slides[t];
          (e.remove(), c.unshift(e));
        }
        if ("object" == typeof t && "length" in t) {
          for (let e = 0; e < t.length; e += 1) t[e] && a.append(t[e]);
          l = o > e ? o + t.length : o;
        } else a.append(t);
        for (let e = 0; e < c.length; e += 1) a.append(c[e]);
        (n.recalcSlides(),
          i.loop && n.loopCreate(),
          (i.observer && !n.isElement) || n.update(),
          i.loop ? n.slideTo(l + n.loopedSlides, 0, !1) : n.slideTo(l, 0, !1));
      }
      function C(e) {
        const t = this,
          { params: n, activeIndex: i } = t;
        let r = i;
        n.loop && ((r -= t.loopedSlides), t.loopDestroy());
        let a,
          o = r;
        if ("object" == typeof e && "length" in e) {
          for (let n = 0; n < e.length; n += 1)
            ((a = e[n]),
              t.slides[a] && t.slides[a].remove(),
              a < o && (o -= 1));
          o = Math.max(o, 0);
        } else
          ((a = e),
            t.slides[a] && t.slides[a].remove(),
            a < o && (o -= 1),
            (o = Math.max(o, 0)));
        (t.recalcSlides(),
          n.loop && t.loopCreate(),
          (n.observer && !t.isElement) || t.update(),
          n.loop ? t.slideTo(o + t.loopedSlides, 0, !1) : t.slideTo(o, 0, !1));
      }
      function M() {
        const e = this,
          t = [];
        for (let n = 0; n < e.slides.length; n += 1) t.push(n);
        e.removeSlide(t);
      }
      function k(e) {
        let { swiper: t } = e;
        Object.assign(t, {
          appendSlide: x.bind(t),
          prependSlide: T.bind(t),
          addSlide: L.bind(t),
          removeSlide: C.bind(t),
          removeAllSlides: M.bind(t),
        });
      }
      function _(e) {
        const {
          effect: t,
          swiper: n,
          on: i,
          setTranslate: r,
          setTransition: a,
          overwriteParams: o,
          perspective: s,
          recreateShadows: l,
          getEffectParams: c,
        } = e;
        let d;
        (i("beforeInit", () => {
          if (n.params.effect !== t) return;
          (n.classNames.push(`${n.params.containerModifierClass}${t}`),
            s &&
              s() &&
              n.classNames.push(`${n.params.containerModifierClass}3d`));
          const e = o ? o() : {};
          (Object.assign(n.params, e), Object.assign(n.originalParams, e));
        }),
          i("setTranslate", () => {
            n.params.effect === t && r();
          }),
          i("setTransition", (e, i) => {
            n.params.effect === t && a(i);
          }),
          i("transitionEnd", () => {
            if (n.params.effect === t && l) {
              if (!c || !c().slideShadows) return;
              (n.slides.forEach((e) => {
                e.querySelectorAll(
                  ".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left",
                ).forEach((e) => e.remove());
              }),
                l());
            }
          }),
          i("virtualUpdate", () => {
            n.params.effect === t &&
              (n.slides.length || (d = !0),
              requestAnimationFrame(() => {
                d && n.slides && n.slides.length && (r(), (d = !1));
              }));
          }));
      }
      function A(e, t) {
        const n = (0, r.g)(t);
        return (
          n !== t &&
            ((n.style.backfaceVisibility = "hidden"),
            (n.style["-webkit-backface-visibility"] = "hidden")),
          n
        );
      }
      function P(e) {
        let { swiper: t, duration: n, transformElements: i, allSlides: a } = e;
        const { activeIndex: o } = t;
        if (t.params.virtualTranslate && 0 !== n) {
          let e,
            n = !1;
          ((e = a
            ? i
            : i.filter((e) => {
                const n = e.classList.contains("swiper-slide-transform")
                  ? ((e) => {
                      if (!e.parentElement)
                        return t.slides.filter(
                          (t) => t.shadowRoot && t.shadowRoot === e.parentNode,
                        )[0];
                      return e.parentElement;
                    })(e)
                  : e;
                return t.getSlideIndex(n) === o;
              })),
            e.forEach((e) => {
              (0, r.k)(e, () => {
                if (n) return;
                if (!t || t.destroyed) return;
                ((n = !0), (t.animating = !1));
                const e = new window.CustomEvent("transitionend", {
                  bubbles: !0,
                  cancelable: !0,
                });
                t.wrapperEl.dispatchEvent(e);
              });
            }));
        }
      }
      function O(e) {
        let { swiper: t, extendParams: n, on: i } = e;
        n({ fadeEffect: { crossFade: !1 } });
        _({
          effect: "fade",
          swiper: t,
          on: i,
          setTranslate: () => {
            const { slides: e } = t;
            t.params.fadeEffect;
            for (let n = 0; n < e.length; n += 1) {
              const e = t.slides[n];
              let i = -e.swiperSlideOffset;
              t.params.virtualTranslate || (i -= t.translate);
              let r = 0;
              t.isHorizontal() || ((r = i), (i = 0));
              const a = t.params.fadeEffect.crossFade
                  ? Math.max(1 - Math.abs(e.progress), 0)
                  : 1 + Math.min(Math.max(e.progress, -1), 0),
                o = A(0, e);
              ((o.style.opacity = a),
                (o.style.transform = `translate3d(${i}px, ${r}px, 0px)`));
            }
          },
          setTransition: (e) => {
            const n = t.slides.map((e) => (0, r.g)(e));
            (n.forEach((t) => {
              t.style.transitionDuration = `${e}ms`;
            }),
              P({
                swiper: t,
                duration: e,
                transformElements: n,
                allSlides: !0,
              }));
          },
          overwriteParams: () => ({
            slidesPerView: 1,
            slidesPerGroup: 1,
            watchSlidesProgress: !0,
            spaceBetween: 0,
            virtualTranslate: !t.params.cssMode,
          }),
        });
      }
      function I(e) {
        let { swiper: t, extendParams: n, on: i } = e;
        n({
          cubeEffect: {
            slideShadows: !0,
            shadow: !0,
            shadowOffset: 20,
            shadowScale: 0.94,
          },
        });
        const a = (e, t, n) => {
          let i = n
              ? e.querySelector(".swiper-slide-shadow-left")
              : e.querySelector(".swiper-slide-shadow-top"),
            a = n
              ? e.querySelector(".swiper-slide-shadow-right")
              : e.querySelector(".swiper-slide-shadow-bottom");
          (i ||
            ((i = (0, r.c)(
              "div",
              (
                "swiper-slide-shadow-cube swiper-slide-shadow-" +
                (n ? "left" : "top")
              ).split(" "),
            )),
            e.append(i)),
            a ||
              ((a = (0, r.c)(
                "div",
                (
                  "swiper-slide-shadow-cube swiper-slide-shadow-" +
                  (n ? "right" : "bottom")
                ).split(" "),
              )),
              e.append(a)),
            i && (i.style.opacity = Math.max(-t, 0)),
            a && (a.style.opacity = Math.max(t, 0)));
        };
        _({
          effect: "cube",
          swiper: t,
          on: i,
          setTranslate: () => {
            const {
                el: e,
                wrapperEl: n,
                slides: i,
                width: o,
                height: s,
                rtlTranslate: l,
                size: c,
                browser: d,
              } = t,
              u = t.params.cubeEffect,
              p = t.isHorizontal(),
              f = t.virtual && t.params.virtual.enabled;
            let h,
              m = 0;
            u.shadow &&
              (p
                ? ((h = t.wrapperEl.querySelector(".swiper-cube-shadow")),
                  h ||
                    ((h = (0, r.c)("div", "swiper-cube-shadow")),
                    t.wrapperEl.append(h)),
                  (h.style.height = `${o}px`))
                : ((h = e.querySelector(".swiper-cube-shadow")),
                  h ||
                    ((h = (0, r.c)("div", "swiper-cube-shadow")),
                    e.append(h))));
            for (let e = 0; e < i.length; e += 1) {
              const n = i[e];
              let r = e;
              f &&
                (r = parseInt(n.getAttribute("data-swiper-slide-index"), 10));
              let o = 90 * r,
                s = Math.floor(o / 360);
              l && ((o = -o), (s = Math.floor(-o / 360)));
              const d = Math.max(Math.min(n.progress, 1), -1);
              let h = 0,
                v = 0,
                g = 0;
              (r % 4 == 0
                ? ((h = 4 * -s * c), (g = 0))
                : (r - 1) % 4 == 0
                  ? ((h = 0), (g = 4 * -s * c))
                  : (r - 2) % 4 == 0
                    ? ((h = c + 4 * s * c), (g = c))
                    : (r - 3) % 4 == 0 && ((h = -c), (g = 3 * c + 4 * c * s)),
                l && (h = -h),
                p || ((v = h), (h = 0)));
              const y = `rotateX(${p ? 0 : -o}deg) rotateY(${p ? o : 0}deg) translate3d(${h}px, ${v}px, ${g}px)`;
              (d <= 1 &&
                d > -1 &&
                ((m = 90 * r + 90 * d),
                l && (m = 90 * -r - 90 * d),
                t.browser &&
                  t.browser.need3dFix &&
                  (Math.abs(m) / 90) % 2 == 1 &&
                  (m += 0.001)),
                (n.style.transform = y),
                u.slideShadows && a(n, d, p));
            }
            if (
              ((n.style.transformOrigin = `50% 50% -${c / 2}px`),
              (n.style["-webkit-transform-origin"] = `50% 50% -${c / 2}px`),
              u.shadow)
            )
              if (p)
                h.style.transform = `translate3d(0px, ${o / 2 + u.shadowOffset}px, ${-o / 2}px) rotateX(89.99deg) rotateZ(0deg) scale(${u.shadowScale})`;
              else {
                const e = Math.abs(m) - 90 * Math.floor(Math.abs(m) / 90),
                  t =
                    1.5 -
                    (Math.sin((2 * e * Math.PI) / 360) / 2 +
                      Math.cos((2 * e * Math.PI) / 360) / 2),
                  n = u.shadowScale,
                  i = u.shadowScale / t,
                  r = u.shadowOffset;
                h.style.transform = `scale3d(${n}, 1, ${i}) translate3d(0px, ${s / 2 + r}px, ${-s / 2 / i}px) rotateX(-89.99deg)`;
              }
            const v =
              (d.isSafari || d.isWebView) && d.needPerspectiveFix ? -c / 2 : 0;
            ((n.style.transform = `translate3d(0px,0,${v}px) rotateX(${t.isHorizontal() ? 0 : m}deg) rotateY(${t.isHorizontal() ? -m : 0}deg)`),
              n.style.setProperty("--swiper-cube-translate-z", `${v}px`));
          },
          setTransition: (e) => {
            const { el: n, slides: i } = t;
            if (
              (i.forEach((t) => {
                ((t.style.transitionDuration = `${e}ms`),
                  t
                    .querySelectorAll(
                      ".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left",
                    )
                    .forEach((t) => {
                      t.style.transitionDuration = `${e}ms`;
                    }));
              }),
              t.params.cubeEffect.shadow && !t.isHorizontal())
            ) {
              const t = n.querySelector(".swiper-cube-shadow");
              t && (t.style.transitionDuration = `${e}ms`);
            }
          },
          recreateShadows: () => {
            const e = t.isHorizontal();
            t.slides.forEach((t) => {
              const n = Math.max(Math.min(t.progress, 1), -1);
              a(t, n, e);
            });
          },
          getEffectParams: () => t.params.cubeEffect,
          perspective: () => !0,
          overwriteParams: () => ({
            slidesPerView: 1,
            slidesPerGroup: 1,
            watchSlidesProgress: !0,
            resistanceRatio: 0,
            spaceBetween: 0,
            centeredSlides: !1,
            virtualTranslate: !0,
          }),
        });
      }
      function j(e, t, n) {
        const i = `swiper-slide-shadow${n ? `-${n}` : ""}${e ? ` swiper-slide-shadow-${e}` : ""}`,
          a = (0, r.g)(t);
        let o = a.querySelector(`.${i.split(" ").join(".")}`);
        return (o || ((o = (0, r.c)("div", i.split(" "))), a.append(o)), o);
      }
      function D(e) {
        let { swiper: t, extendParams: n, on: i } = e;
        n({ flipEffect: { slideShadows: !0, limitRotation: !0 } });
        const a = (e, n) => {
          let i = t.isHorizontal()
              ? e.querySelector(".swiper-slide-shadow-left")
              : e.querySelector(".swiper-slide-shadow-top"),
            r = t.isHorizontal()
              ? e.querySelector(".swiper-slide-shadow-right")
              : e.querySelector(".swiper-slide-shadow-bottom");
          (i || (i = j("flip", e, t.isHorizontal() ? "left" : "top")),
            r || (r = j("flip", e, t.isHorizontal() ? "right" : "bottom")),
            i && (i.style.opacity = Math.max(-n, 0)),
            r && (r.style.opacity = Math.max(n, 0)));
        };
        _({
          effect: "flip",
          swiper: t,
          on: i,
          setTranslate: () => {
            const { slides: e, rtlTranslate: n } = t,
              i = t.params.flipEffect;
            for (let r = 0; r < e.length; r += 1) {
              const o = e[r];
              let s = o.progress;
              t.params.flipEffect.limitRotation &&
                (s = Math.max(Math.min(o.progress, 1), -1));
              const l = o.swiperSlideOffset;
              let c = -180 * s,
                d = 0,
                u = t.params.cssMode ? -l - t.translate : -l,
                p = 0;
              (t.isHorizontal()
                ? n && (c = -c)
                : ((p = u), (u = 0), (d = -c), (c = 0)),
                t.browser &&
                  t.browser.need3dFix &&
                  ((Math.abs(c) / 90) % 2 == 1 && (c += 0.001),
                  (Math.abs(d) / 90) % 2 == 1 && (d += 0.001)),
                (o.style.zIndex = -Math.abs(Math.round(s)) + e.length),
                i.slideShadows && a(o, s));
              const f = `translate3d(${u}px, ${p}px, 0px) rotateX(${d}deg) rotateY(${c}deg)`;
              A(0, o).style.transform = f;
            }
          },
          setTransition: (e) => {
            const n = t.slides.map((e) => (0, r.g)(e));
            (n.forEach((t) => {
              ((t.style.transitionDuration = `${e}ms`),
                t
                  .querySelectorAll(
                    ".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left",
                  )
                  .forEach((t) => {
                    t.style.transitionDuration = `${e}ms`;
                  }));
            }),
              P({ swiper: t, duration: e, transformElements: n }));
          },
          recreateShadows: () => {
            (t.params.flipEffect,
              t.slides.forEach((e) => {
                let n = e.progress;
                (t.params.flipEffect.limitRotation &&
                  (n = Math.max(Math.min(e.progress, 1), -1)),
                  a(e, n));
              }));
          },
          getEffectParams: () => t.params.flipEffect,
          perspective: () => !0,
          overwriteParams: () => ({
            slidesPerView: 1,
            slidesPerGroup: 1,
            watchSlidesProgress: !0,
            spaceBetween: 0,
            virtualTranslate: !t.params.cssMode,
          }),
        });
      }
      function q(e) {
        let { swiper: t, extendParams: n, on: i } = e;
        n({
          coverflowEffect: {
            rotate: 50,
            stretch: 0,
            depth: 100,
            scale: 1,
            modifier: 1,
            slideShadows: !0,
          },
        });
        _({
          effect: "coverflow",
          swiper: t,
          on: i,
          setTranslate: () => {
            const { width: e, height: n, slides: i, slidesSizesGrid: r } = t,
              a = t.params.coverflowEffect,
              o = t.isHorizontal(),
              s = t.translate,
              l = o ? e / 2 - s : n / 2 - s,
              c = o ? a.rotate : -a.rotate,
              d = a.depth;
            for (let e = 0, n = i.length; e < n; e += 1) {
              const n = i[e],
                s = r[e],
                u = (l - n.swiperSlideOffset - s / 2) / s,
                p =
                  "function" == typeof a.modifier
                    ? a.modifier(u)
                    : u * a.modifier;
              let f = o ? c * p : 0,
                h = o ? 0 : c * p,
                m = -d * Math.abs(p),
                v = a.stretch;
              "string" == typeof v &&
                -1 !== v.indexOf("%") &&
                (v = (parseFloat(a.stretch) / 100) * s);
              let g = o ? 0 : v * p,
                y = o ? v * p : 0,
                w = 1 - (1 - a.scale) * Math.abs(p);
              (Math.abs(y) < 0.001 && (y = 0),
                Math.abs(g) < 0.001 && (g = 0),
                Math.abs(m) < 0.001 && (m = 0),
                Math.abs(f) < 0.001 && (f = 0),
                Math.abs(h) < 0.001 && (h = 0),
                Math.abs(w) < 0.001 && (w = 0),
                t.browser &&
                  t.browser.need3dFix &&
                  ((Math.abs(f) / 90) % 2 == 1 && (f += 0.001),
                  (Math.abs(h) / 90) % 2 == 1 && (h += 0.001)));
              const b = `translate3d(${y}px,${g}px,${m}px)  rotateX(${h}deg) rotateY(${f}deg) scale(${w})`;
              if (
                ((A(0, n).style.transform = b),
                (n.style.zIndex = 1 - Math.abs(Math.round(p))),
                a.slideShadows)
              ) {
                let e = o
                    ? n.querySelector(".swiper-slide-shadow-left")
                    : n.querySelector(".swiper-slide-shadow-top"),
                  t = o
                    ? n.querySelector(".swiper-slide-shadow-right")
                    : n.querySelector(".swiper-slide-shadow-bottom");
                (e || (e = j("coverflow", n, o ? "left" : "top")),
                  t || (t = j("coverflow", n, o ? "right" : "bottom")),
                  e && (e.style.opacity = p > 0 ? p : 0),
                  t && (t.style.opacity = -p > 0 ? -p : 0));
              }
            }
          },
          setTransition: (e) => {
            t.slides
              .map((e) => (0, r.g)(e))
              .forEach((t) => {
                ((t.style.transitionDuration = `${e}ms`),
                  t
                    .querySelectorAll(
                      ".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left",
                    )
                    .forEach((t) => {
                      t.style.transitionDuration = `${e}ms`;
                    }));
              });
          },
          perspective: () => !0,
          overwriteParams: () => ({ watchSlidesProgress: !0 }),
        });
      }
      function z(e) {
        let { swiper: t, extendParams: n, on: i } = e;
        n({
          creativeEffect: {
            limitProgress: 1,
            shadowPerProgress: !1,
            progressMultiplier: 1,
            perspective: !0,
            prev: {
              translate: [0, 0, 0],
              rotate: [0, 0, 0],
              opacity: 1,
              scale: 1,
            },
            next: {
              translate: [0, 0, 0],
              rotate: [0, 0, 0],
              opacity: 1,
              scale: 1,
            },
          },
        });
        const a = (e) => ("string" == typeof e ? e : `${e}px`);
        _({
          effect: "creative",
          swiper: t,
          on: i,
          setTranslate: () => {
            const { slides: e, wrapperEl: n, slidesSizesGrid: i } = t,
              r = t.params.creativeEffect,
              { progressMultiplier: o } = r,
              s = t.params.centeredSlides;
            if (s) {
              const e = i[0] / 2 - t.params.slidesOffsetBefore || 0;
              n.style.transform = `translateX(calc(50% - ${e}px))`;
            }
            for (let n = 0; n < e.length; n += 1) {
              const i = e[n],
                l = i.progress,
                c = Math.min(
                  Math.max(i.progress, -r.limitProgress),
                  r.limitProgress,
                );
              let d = c;
              s ||
                (d = Math.min(
                  Math.max(i.originalProgress, -r.limitProgress),
                  r.limitProgress,
                ));
              const u = i.swiperSlideOffset,
                p = [t.params.cssMode ? -u - t.translate : -u, 0, 0],
                f = [0, 0, 0];
              let h = !1;
              t.isHorizontal() || ((p[1] = p[0]), (p[0] = 0));
              let m = {
                translate: [0, 0, 0],
                rotate: [0, 0, 0],
                scale: 1,
                opacity: 1,
              };
              (c < 0
                ? ((m = r.next), (h = !0))
                : c > 0 && ((m = r.prev), (h = !0)),
                p.forEach((e, t) => {
                  p[t] =
                    `calc(${e}px + (${a(m.translate[t])} * ${Math.abs(c * o)}))`;
                }),
                f.forEach((e, n) => {
                  let i = m.rotate[n] * Math.abs(c * o);
                  (t.browser &&
                    t.browser.need3dFix &&
                    (Math.abs(i) / 90) % 2 == 1 &&
                    (i += 0.001),
                    (f[n] = i));
                }),
                (i.style.zIndex = -Math.abs(Math.round(l)) + e.length));
              const v = p.join(", "),
                g = `rotateX(${f[0]}deg) rotateY(${f[1]}deg) rotateZ(${f[2]}deg)`,
                y =
                  d < 0
                    ? `scale(${1 + (1 - m.scale) * d * o})`
                    : `scale(${1 - (1 - m.scale) * d * o})`,
                w =
                  d < 0
                    ? 1 + (1 - m.opacity) * d * o
                    : 1 - (1 - m.opacity) * d * o,
                b = `translate3d(${v}) ${g} ${y}`;
              if ((h && m.shadow) || !h) {
                let e = i.querySelector(".swiper-slide-shadow");
                if ((!e && m.shadow && (e = j("creative", i)), e)) {
                  const t = r.shadowPerProgress ? c * (1 / r.limitProgress) : c;
                  e.style.opacity = Math.min(Math.max(Math.abs(t), 0), 1);
                }
              }
              const E = A(0, i);
              ((E.style.transform = b),
                (E.style.opacity = w),
                m.origin && (E.style.transformOrigin = m.origin));
            }
          },
          setTransition: (e) => {
            const n = t.slides.map((e) => (0, r.g)(e));
            (n.forEach((t) => {
              ((t.style.transitionDuration = `${e}ms`),
                t.querySelectorAll(".swiper-slide-shadow").forEach((t) => {
                  t.style.transitionDuration = `${e}ms`;
                }));
            }),
              P({
                swiper: t,
                duration: e,
                transformElements: n,
                allSlides: !0,
              }));
          },
          perspective: () => t.params.creativeEffect.perspective,
          overwriteParams: () => ({
            watchSlidesProgress: !0,
            virtualTranslate: !t.params.cssMode,
          }),
        });
      }
      function N(e) {
        let { swiper: t, extendParams: n, on: i } = e;
        n({
          cardsEffect: {
            slideShadows: !0,
            rotate: !0,
            perSlideRotate: 2,
            perSlideOffset: 8,
          },
        });
        _({
          effect: "cards",
          swiper: t,
          on: i,
          setTranslate: () => {
            const { slides: e, activeIndex: n, rtlTranslate: i } = t,
              r = t.params.cardsEffect,
              { startTranslate: a, isTouched: o } = t.touchEventsData,
              s = i ? -t.translate : t.translate;
            for (let l = 0; l < e.length; l += 1) {
              const c = e[l],
                d = c.progress,
                u = Math.min(Math.max(d, -4), 4);
              let p = c.swiperSlideOffset;
              (t.params.centeredSlides &&
                !t.params.cssMode &&
                (t.wrapperEl.style.transform = `translateX(${t.minTranslate()}px)`),
                t.params.centeredSlides &&
                  t.params.cssMode &&
                  (p -= e[0].swiperSlideOffset));
              let f = t.params.cssMode ? -p - t.translate : -p,
                h = 0;
              const m = -100 * Math.abs(u);
              let v = 1,
                g = -r.perSlideRotate * u,
                y = r.perSlideOffset - 0.75 * Math.abs(u);
              const w =
                  t.virtual && t.params.virtual.enabled
                    ? t.virtual.from + l
                    : l,
                b =
                  (w === n || w === n - 1) &&
                  u > 0 &&
                  u < 1 &&
                  (o || t.params.cssMode) &&
                  s < a,
                E =
                  (w === n || w === n + 1) &&
                  u < 0 &&
                  u > -1 &&
                  (o || t.params.cssMode) &&
                  s > a;
              if (b || E) {
                const e = (1 - Math.abs((Math.abs(u) - 0.5) / 0.5)) ** 0.5;
                ((g += -28 * u * e),
                  (v += -0.5 * e),
                  (y += 96 * e),
                  (h = -25 * e * Math.abs(u) + "%"));
              }
              if (
                ((f =
                  u < 0
                    ? `calc(${f}px ${i ? "-" : "+"} (${y * Math.abs(u)}%))`
                    : u > 0
                      ? `calc(${f}px ${i ? "-" : "+"} (-${y * Math.abs(u)}%))`
                      : `${f}px`),
                !t.isHorizontal())
              ) {
                const e = h;
                ((h = f), (f = e));
              }
              const S = u < 0 ? "" + (1 + (1 - v) * u) : "" + (1 - (1 - v) * u),
                x = `\n        translate3d(${f}, ${h}, ${m}px)\n        rotateZ(${r.rotate ? (i ? -g : g) : 0}deg)\n        scale(${S})\n      `;
              if (r.slideShadows) {
                let e = c.querySelector(".swiper-slide-shadow");
                (e || (e = j("cards", c)),
                  e &&
                    (e.style.opacity = Math.min(
                      Math.max((Math.abs(u) - 0.5) / 0.5, 0),
                      1,
                    )));
              }
              c.style.zIndex = -Math.abs(Math.round(d)) + e.length;
              A(0, c).style.transform = x;
            }
          },
          setTransition: (e) => {
            const n = t.slides.map((e) => (0, r.g)(e));
            (n.forEach((t) => {
              ((t.style.transitionDuration = `${e}ms`),
                t.querySelectorAll(".swiper-slide-shadow").forEach((t) => {
                  t.style.transitionDuration = `${e}ms`;
                }));
            }),
              P({ swiper: t, duration: e, transformElements: n }));
          },
          perspective: () => !0,
          overwriteParams: () => ({
            watchSlidesProgress: !0,
            virtualTranslate: !t.params.cssMode,
          }),
        });
      }
    },
    72273: (e, t, n) => {
      "use strict";
      function i(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var i = Object.getOwnPropertySymbols(e);
          (t &&
            (i = i.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            n.push.apply(n, i));
        }
        return n;
      }
      function r(e) {
        for (var t = 1; t < arguments.length; t++) {
          var n = null != arguments[t] ? arguments[t] : {};
          t % 2
            ? i(Object(n), !0).forEach(function (t) {
                u(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : i(Object(n)).forEach(function (t) {
                  Object.defineProperty(
                    e,
                    t,
                    Object.getOwnPropertyDescriptor(n, t),
                  );
                });
        }
        return e;
      }
      function a() {
        a = function () {
          return e;
        };
        var e = {},
          t = Object.prototype,
          n = t.hasOwnProperty,
          i =
            Object.defineProperty ||
            function (e, t, n) {
              e[t] = n.value;
            },
          r = "function" == typeof Symbol ? Symbol : {},
          o = r.iterator || "@@iterator",
          s = r.asyncIterator || "@@asyncIterator",
          l = r.toStringTag || "@@toStringTag";
        function c(e, t, n) {
          return (
            Object.defineProperty(e, t, {
              value: n,
              enumerable: !0,
              configurable: !0,
              writable: !0,
            }),
            e[t]
          );
        }
        try {
          c({}, "");
        } catch (e) {
          c = function (e, t, n) {
            return (e[t] = n);
          };
        }
        function d(e, t, n, r) {
          var a = t && t.prototype instanceof f ? t : f,
            o = Object.create(a.prototype),
            s = new C(r || []);
          return (i(o, "_invoke", { value: S(e, n, s) }), o);
        }
        function u(e, t, n) {
          try {
            return { type: "normal", arg: e.call(t, n) };
          } catch (e) {
            return { type: "throw", arg: e };
          }
        }
        e.wrap = d;
        var p = {};
        function f() {}
        function h() {}
        function m() {}
        var v = {};
        c(v, o, function () {
          return this;
        });
        var g = Object.getPrototypeOf,
          y = g && g(g(M([])));
        y && y !== t && n.call(y, o) && (v = y);
        var w = (m.prototype = f.prototype = Object.create(v));
        function b(e) {
          ["next", "throw", "return"].forEach(function (t) {
            c(e, t, function (e) {
              return this._invoke(t, e);
            });
          });
        }
        function E(e, t) {
          function r(i, a, o, s) {
            var l = u(e[i], e, a);
            if ("throw" !== l.type) {
              var c = l.arg,
                d = c.value;
              return d && "object" == typeof d && n.call(d, "__await")
                ? t.resolve(d.__await).then(
                    function (e) {
                      r("next", e, o, s);
                    },
                    function (e) {
                      r("throw", e, o, s);
                    },
                  )
                : t.resolve(d).then(
                    function (e) {
                      ((c.value = e), o(c));
                    },
                    function (e) {
                      return r("throw", e, o, s);
                    },
                  );
            }
            s(l.arg);
          }
          var a;
          i(this, "_invoke", {
            value: function (e, n) {
              function i() {
                return new t(function (t, i) {
                  r(e, n, t, i);
                });
              }
              return (a = a ? a.then(i, i) : i());
            },
          });
        }
        function S(e, t, n) {
          var i = "suspendedStart";
          return function (r, a) {
            if ("executing" === i)
              throw new Error("Generator is already running");
            if ("completed" === i) {
              if ("throw" === r) throw a;
              return k();
            }
            for (n.method = r, n.arg = a; ; ) {
              var o = n.delegate;
              if (o) {
                var s = x(o, n);
                if (s) {
                  if (s === p) continue;
                  return s;
                }
              }
              if ("next" === n.method) n.sent = n._sent = n.arg;
              else if ("throw" === n.method) {
                if ("suspendedStart" === i) throw ((i = "completed"), n.arg);
                n.dispatchException(n.arg);
              } else "return" === n.method && n.abrupt("return", n.arg);
              i = "executing";
              var l = u(e, t, n);
              if ("normal" === l.type) {
                if (
                  ((i = n.done ? "completed" : "suspendedYield"), l.arg === p)
                )
                  continue;
                return { value: l.arg, done: n.done };
              }
              "throw" === l.type &&
                ((i = "completed"), (n.method = "throw"), (n.arg = l.arg));
            }
          };
        }
        function x(e, t) {
          var n = t.method,
            i = e.iterator[n];
          if (void 0 === i)
            return (
              (t.delegate = null),
              ("throw" === n &&
                e.iterator.return &&
                ((t.method = "return"),
                (t.arg = void 0),
                x(e, t),
                "throw" === t.method)) ||
                ("return" !== n &&
                  ((t.method = "throw"),
                  (t.arg = new TypeError(
                    "The iterator does not provide a '" + n + "' method",
                  )))),
              p
            );
          var r = u(i, e.iterator, t.arg);
          if ("throw" === r.type)
            return (
              (t.method = "throw"),
              (t.arg = r.arg),
              (t.delegate = null),
              p
            );
          var a = r.arg;
          return a
            ? a.done
              ? ((t[e.resultName] = a.value),
                (t.next = e.nextLoc),
                "return" !== t.method &&
                  ((t.method = "next"), (t.arg = void 0)),
                (t.delegate = null),
                p)
              : a
            : ((t.method = "throw"),
              (t.arg = new TypeError("iterator result is not an object")),
              (t.delegate = null),
              p);
        }
        function T(e) {
          var t = { tryLoc: e[0] };
          (1 in e && (t.catchLoc = e[1]),
            2 in e && ((t.finallyLoc = e[2]), (t.afterLoc = e[3])),
            this.tryEntries.push(t));
        }
        function L(e) {
          var t = e.completion || {};
          ((t.type = "normal"), delete t.arg, (e.completion = t));
        }
        function C(e) {
          ((this.tryEntries = [{ tryLoc: "root" }]),
            e.forEach(T, this),
            this.reset(!0));
        }
        function M(e) {
          if (e) {
            var t = e[o];
            if (t) return t.call(e);
            if ("function" == typeof e.next) return e;
            if (!isNaN(e.length)) {
              var i = -1,
                r = function t() {
                  for (; ++i < e.length; )
                    if (n.call(e, i))
                      return ((t.value = e[i]), (t.done = !1), t);
                  return ((t.value = void 0), (t.done = !0), t);
                };
              return (r.next = r);
            }
          }
          return { next: k };
        }
        function k() {
          return { value: void 0, done: !0 };
        }
        return (
          (h.prototype = m),
          i(w, "constructor", { value: m, configurable: !0 }),
          i(m, "constructor", { value: h, configurable: !0 }),
          (h.displayName = c(m, l, "GeneratorFunction")),
          (e.isGeneratorFunction = function (e) {
            var t = "function" == typeof e && e.constructor;
            return (
              !!t &&
              (t === h || "GeneratorFunction" === (t.displayName || t.name))
            );
          }),
          (e.mark = function (e) {
            return (
              Object.setPrototypeOf
                ? Object.setPrototypeOf(e, m)
                : ((e.__proto__ = m), c(e, l, "GeneratorFunction")),
              (e.prototype = Object.create(w)),
              e
            );
          }),
          (e.awrap = function (e) {
            return { __await: e };
          }),
          b(E.prototype),
          c(E.prototype, s, function () {
            return this;
          }),
          (e.AsyncIterator = E),
          (e.async = function (t, n, i, r, a) {
            void 0 === a && (a = Promise);
            var o = new E(d(t, n, i, r), a);
            return e.isGeneratorFunction(n)
              ? o
              : o.next().then(function (e) {
                  return e.done ? e.value : o.next();
                });
          }),
          b(w),
          c(w, l, "Generator"),
          c(w, o, function () {
            return this;
          }),
          c(w, "toString", function () {
            return "[object Generator]";
          }),
          (e.keys = function (e) {
            var t = Object(e),
              n = [];
            for (var i in t) n.push(i);
            return (
              n.reverse(),
              function e() {
                for (; n.length; ) {
                  var i = n.pop();
                  if (i in t) return ((e.value = i), (e.done = !1), e);
                }
                return ((e.done = !0), e);
              }
            );
          }),
          (e.values = M),
          (C.prototype = {
            constructor: C,
            reset: function (e) {
              if (
                ((this.prev = 0),
                (this.next = 0),
                (this.sent = this._sent = void 0),
                (this.done = !1),
                (this.delegate = null),
                (this.method = "next"),
                (this.arg = void 0),
                this.tryEntries.forEach(L),
                !e)
              )
                for (var t in this)
                  "t" === t.charAt(0) &&
                    n.call(this, t) &&
                    !isNaN(+t.slice(1)) &&
                    (this[t] = void 0);
            },
            stop: function () {
              this.done = !0;
              var e = this.tryEntries[0].completion;
              if ("throw" === e.type) throw e.arg;
              return this.rval;
            },
            dispatchException: function (e) {
              if (this.done) throw e;
              var t = this;
              function i(n, i) {
                return (
                  (o.type = "throw"),
                  (o.arg = e),
                  (t.next = n),
                  i && ((t.method = "next"), (t.arg = void 0)),
                  !!i
                );
              }
              for (var r = this.tryEntries.length - 1; r >= 0; --r) {
                var a = this.tryEntries[r],
                  o = a.completion;
                if ("root" === a.tryLoc) return i("end");
                if (a.tryLoc <= this.prev) {
                  var s = n.call(a, "catchLoc"),
                    l = n.call(a, "finallyLoc");
                  if (s && l) {
                    if (this.prev < a.catchLoc) return i(a.catchLoc, !0);
                    if (this.prev < a.finallyLoc) return i(a.finallyLoc);
                  } else if (s) {
                    if (this.prev < a.catchLoc) return i(a.catchLoc, !0);
                  } else {
                    if (!l)
                      throw new Error("try statement without catch or finally");
                    if (this.prev < a.finallyLoc) return i(a.finallyLoc);
                  }
                }
              }
            },
            abrupt: function (e, t) {
              for (var i = this.tryEntries.length - 1; i >= 0; --i) {
                var r = this.tryEntries[i];
                if (
                  r.tryLoc <= this.prev &&
                  n.call(r, "finallyLoc") &&
                  this.prev < r.finallyLoc
                ) {
                  var a = r;
                  break;
                }
              }
              a &&
                ("break" === e || "continue" === e) &&
                a.tryLoc <= t &&
                t <= a.finallyLoc &&
                (a = null);
              var o = a ? a.completion : {};
              return (
                (o.type = e),
                (o.arg = t),
                a
                  ? ((this.method = "next"), (this.next = a.finallyLoc), p)
                  : this.complete(o)
              );
            },
            complete: function (e, t) {
              if ("throw" === e.type) throw e.arg;
              return (
                "break" === e.type || "continue" === e.type
                  ? (this.next = e.arg)
                  : "return" === e.type
                    ? ((this.rval = this.arg = e.arg),
                      (this.method = "return"),
                      (this.next = "end"))
                    : "normal" === e.type && t && (this.next = t),
                p
              );
            },
            finish: function (e) {
              for (var t = this.tryEntries.length - 1; t >= 0; --t) {
                var n = this.tryEntries[t];
                if (n.finallyLoc === e)
                  return (this.complete(n.completion, n.afterLoc), L(n), p);
              }
            },
            catch: function (e) {
              for (var t = this.tryEntries.length - 1; t >= 0; --t) {
                var n = this.tryEntries[t];
                if (n.tryLoc === e) {
                  var i = n.completion;
                  if ("throw" === i.type) {
                    var r = i.arg;
                    L(n);
                  }
                  return r;
                }
              }
              throw new Error("illegal catch attempt");
            },
            delegateYield: function (e, t, n) {
              return (
                (this.delegate = { iterator: M(e), resultName: t, nextLoc: n }),
                "next" === this.method && (this.arg = void 0),
                p
              );
            },
          }),
          e
        );
      }
      function o(e, t, n, i, r, a, o) {
        try {
          var s = e[a](o),
            l = s.value;
        } catch (e) {
          return void n(e);
        }
        s.done ? t(l) : Promise.resolve(l).then(i, r);
      }
      function s(e) {
        return function () {
          var t = this,
            n = arguments;
          return new Promise(function (i, r) {
            var a = e.apply(t, n);
            function s(e) {
              o(a, i, r, s, l, "next", e);
            }
            function l(e) {
              o(a, i, r, s, l, "throw", e);
            }
            s(void 0);
          });
        };
      }
      function l(e, t) {
        if (!(e instanceof t))
          throw new TypeError("Cannot call a class as a function");
      }
      function c(e, t) {
        for (var n = 0; n < t.length; n++) {
          var i = t[n];
          ((i.enumerable = i.enumerable || !1),
            (i.configurable = !0),
            "value" in i && (i.writable = !0),
            Object.defineProperty(e, w(i.key), i));
        }
      }
      function d(e, t, n) {
        return (
          t && c(e.prototype, t),
          n && c(e, n),
          Object.defineProperty(e, "prototype", { writable: !1 }),
          e
        );
      }
      function u(e, t, n) {
        return (
          (t = w(t)) in e
            ? Object.defineProperty(e, t, {
                value: n,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              })
            : (e[t] = n),
          e
        );
      }
      function p(e) {
        return (
          (p = Object.setPrototypeOf
            ? Object.getPrototypeOf.bind()
            : function (e) {
                return e.__proto__ || Object.getPrototypeOf(e);
              }),
          p(e)
        );
      }
      function f(e, t) {
        return (
          (f = Object.setPrototypeOf
            ? Object.setPrototypeOf.bind()
            : function (e, t) {
                return ((e.__proto__ = t), e);
              }),
          f(e, t)
        );
      }
      function h() {
        if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" == typeof Proxy) return !0;
        try {
          return (
            Boolean.prototype.valueOf.call(
              Reflect.construct(Boolean, [], function () {}),
            ),
            !0
          );
        } catch (e) {
          return !1;
        }
      }
      function m(e, t, n) {
        return (
          (m = h()
            ? Reflect.construct.bind()
            : function (e, t, n) {
                var i = [null];
                i.push.apply(i, t);
                var r = new (Function.bind.apply(e, i))();
                return (n && f(r, n.prototype), r);
              }),
          m.apply(null, arguments)
        );
      }
      function v(e) {
        var t = "function" == typeof Map ? new Map() : void 0;
        return (
          (v = function (e) {
            if (
              null === e ||
              ((n = e),
              -1 === Function.toString.call(n).indexOf("[native code]"))
            )
              return e;
            var n;
            if ("function" != typeof e)
              throw new TypeError(
                "Super expression must either be null or a function",
              );
            if (void 0 !== t) {
              if (t.has(e)) return t.get(e);
              t.set(e, i);
            }
            function i() {
              return m(e, arguments, p(this).constructor);
            }
            return (
              (i.prototype = Object.create(e.prototype, {
                constructor: {
                  value: i,
                  enumerable: !1,
                  writable: !0,
                  configurable: !0,
                },
              })),
              f(i, e)
            );
          }),
          v(e)
        );
      }
      function g(e) {
        if (void 0 === e)
          throw new ReferenceError(
            "this hasn't been initialised - super() hasn't been called",
          );
        return e;
      }
      function y(e) {
        var t = h();
        return function () {
          var n,
            i = p(e);
          if (t) {
            var r = p(this).constructor;
            n = Reflect.construct(i, arguments, r);
          } else n = i.apply(this, arguments);
          return (function (e, t) {
            if (t && ("object" == typeof t || "function" == typeof t)) return t;
            if (void 0 !== t)
              throw new TypeError(
                "Derived constructors may only return object or undefined",
              );
            return g(e);
          })(this, n);
        };
      }
      function w(e) {
        var t = (function (e, t) {
          if ("object" != typeof e || null === e) return e;
          var n = e[Symbol.toPrimitive];
          if (void 0 !== n) {
            var i = n.call(e, t || "default");
            if ("object" != typeof i) return i;
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }
          return ("string" === t ? String : Number)(e);
        })(e, "string");
        return "symbol" == typeof t ? t : String(t);
      }
      (n.r(t), n.d(t, { default: () => U }));
      var b = void 0 !== n.g && "[object global]" === {}.toString.call(n.g);
      function E(e, t) {
        return 0 === e.indexOf(t.toLowerCase())
          ? e
          : ""
              .concat(t.toLowerCase())
              .concat(e.substr(0, 1).toUpperCase())
              .concat(e.substr(1));
      }
      function S(e) {
        return /^(https?:)?\/\/((player|www)\.)?vimeo\.com(?=$|\/)/.test(e);
      }
      function x(e) {
        return /^https:\/\/player\.vimeo\.com\/video\/\d+/.test(e);
      }
      function T() {
        var e,
          t =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          n = t.id,
          i = t.url,
          r = n || i;
        if (!r)
          throw new Error(
            "An id or url must be passed, either in an options object or as a data-vimeo-id or data-vimeo-url attribute.",
          );
        if (
          ((e = r), !isNaN(parseFloat(e)) && isFinite(e) && Math.floor(e) == e)
        )
          return "https://vimeo.com/".concat(r);
        if (S(r)) return r.replace("http:", "https:");
        if (n) throw new TypeError("“".concat(n, "” is not a valid video id."));
        throw new TypeError("“".concat(r, "” is not a vimeo.com url."));
      }
      var L = function (e, t, n) {
          var i =
              arguments.length > 3 && void 0 !== arguments[3]
                ? arguments[3]
                : "addEventListener",
            r =
              arguments.length > 4 && void 0 !== arguments[4]
                ? arguments[4]
                : "removeEventListener",
            a = "string" == typeof t ? [t] : t;
          return (
            a.forEach(function (t) {
              e[i](t, n);
            }),
            {
              cancel: function () {
                return a.forEach(function (t) {
                  return e[r](t, n);
                });
              },
            }
          );
        },
        C = void 0 !== Array.prototype.indexOf,
        M = "undefined" != typeof window && void 0 !== window.postMessage;
      if (!(b || (C && M)))
        throw new Error(
          "Sorry, the Vimeo Player API is not available in this browser.",
        );
      var k =
        "undefined" != typeof globalThis
          ? globalThis
          : "undefined" != typeof window
            ? window
            : void 0 !== n.g
              ? n.g
              : "undefined" != typeof self
                ? self
                : {};
      !(function (e) {
        if (!e.WeakMap) {
          var t = Object.prototype.hasOwnProperty,
            n =
              Object.defineProperty &&
              (function () {
                try {
                  return 1 === Object.defineProperty({}, "x", { value: 1 }).x;
                } catch (e) {}
              })(),
            i = function (e, t, i) {
              n
                ? Object.defineProperty(e, t, {
                    configurable: !0,
                    writable: !0,
                    value: i,
                  })
                : (e[t] = i);
            };
          e.WeakMap = (function () {
            function e() {
              if (void 0 === this)
                throw new TypeError("Constructor WeakMap requires 'new'");
              if (
                (i(this, "_id", "_WeakMap" + "_" + a() + "." + a()),
                arguments.length > 0)
              )
                throw new TypeError("WeakMap iterable is not supported");
            }
            function n(e, n) {
              if (!r(e) || !t.call(e, "_id"))
                throw new TypeError(
                  n + " method called on incompatible receiver " + typeof e,
                );
            }
            function a() {
              return Math.random().toString().substring(2);
            }
            return (
              i(e.prototype, "delete", function (e) {
                if ((n(this, "delete"), !r(e))) return !1;
                var t = e[this._id];
                return !(!t || t[0] !== e) && (delete e[this._id], !0);
              }),
              i(e.prototype, "get", function (e) {
                if ((n(this, "get"), r(e))) {
                  var t = e[this._id];
                  return t && t[0] === e ? t[1] : void 0;
                }
              }),
              i(e.prototype, "has", function (e) {
                if ((n(this, "has"), !r(e))) return !1;
                var t = e[this._id];
                return !(!t || t[0] !== e);
              }),
              i(e.prototype, "set", function (e, t) {
                if ((n(this, "set"), !r(e)))
                  throw new TypeError("Invalid value used as weak map key");
                var a = e[this._id];
                return a && a[0] === e
                  ? ((a[1] = t), this)
                  : (i(e, this._id, [e, t]), this);
              }),
              i(e, "_polyfill", !0),
              e
            );
          })();
        }
        function r(e) {
          return Object(e) === e;
        }
      })(
        "undefined" != typeof globalThis
          ? globalThis
          : "undefined" != typeof self
            ? self
            : "undefined" != typeof window
              ? window
              : k,
      );
      var _,
        A,
        P =
          ((_ = function (e) {
            var t, n, i;
            ((i = function () {
              var e,
                t,
                n,
                i = Object.prototype.toString,
                r =
                  "undefined" != typeof setImmediate
                    ? function (e) {
                        return setImmediate(e);
                      }
                    : setTimeout;
              try {
                (Object.defineProperty({}, "x", {}),
                  (e = function (e, t, n, i) {
                    return Object.defineProperty(e, t, {
                      value: n,
                      writable: !0,
                      configurable: !1 !== i,
                    });
                  }));
              } catch (t) {
                e = function (e, t, n) {
                  return ((e[t] = n), e);
                };
              }
              function a(e, i) {
                (n.add(e, i), t || (t = r(n.drain)));
              }
              function o(e) {
                var t,
                  n = typeof e;
                return (
                  null == e ||
                    ("object" != n && "function" != n) ||
                    (t = e.then),
                  "function" == typeof t && t
                );
              }
              function s() {
                for (var e = 0; e < this.chain.length; e++)
                  l(
                    this,
                    1 === this.state
                      ? this.chain[e].success
                      : this.chain[e].failure,
                    this.chain[e],
                  );
                this.chain.length = 0;
              }
              function l(e, t, n) {
                var i, r;
                try {
                  !1 === t
                    ? n.reject(e.msg)
                    : (i = !0 === t ? e.msg : t.call(void 0, e.msg)) ===
                        n.promise
                      ? n.reject(TypeError("Promise-chain cycle"))
                      : (r = o(i))
                        ? r.call(i, n.resolve, n.reject)
                        : n.resolve(i);
                } catch (e) {
                  n.reject(e);
                }
              }
              function c(e) {
                var t,
                  n = this;
                if (!n.triggered) {
                  ((n.triggered = !0), n.def && (n = n.def));
                  try {
                    (t = o(e))
                      ? a(function () {
                          var i = new p(n);
                          try {
                            t.call(
                              e,
                              function () {
                                c.apply(i, arguments);
                              },
                              function () {
                                d.apply(i, arguments);
                              },
                            );
                          } catch (e) {
                            d.call(i, e);
                          }
                        })
                      : ((n.msg = e),
                        (n.state = 1),
                        n.chain.length > 0 && a(s, n));
                  } catch (e) {
                    d.call(new p(n), e);
                  }
                }
              }
              function d(e) {
                var t = this;
                t.triggered ||
                  ((t.triggered = !0),
                  t.def && (t = t.def),
                  (t.msg = e),
                  (t.state = 2),
                  t.chain.length > 0 && a(s, t));
              }
              function u(e, t, n, i) {
                for (var r = 0; r < t.length; r++)
                  !(function (r) {
                    e.resolve(t[r]).then(function (e) {
                      n(r, e);
                    }, i);
                  })(r);
              }
              function p(e) {
                ((this.def = e), (this.triggered = !1));
              }
              function f(e) {
                ((this.promise = e),
                  (this.state = 0),
                  (this.triggered = !1),
                  (this.chain = []),
                  (this.msg = void 0));
              }
              function h(e) {
                if ("function" != typeof e) throw TypeError("Not a function");
                if (0 !== this.__NPO__) throw TypeError("Not a promise");
                this.__NPO__ = 1;
                var t = new f(this);
                ((this.then = function (e, n) {
                  var i = {
                    success: "function" != typeof e || e,
                    failure: "function" == typeof n && n,
                  };
                  return (
                    (i.promise = new this.constructor(function (e, t) {
                      if ("function" != typeof e || "function" != typeof t)
                        throw TypeError("Not a function");
                      ((i.resolve = e), (i.reject = t));
                    })),
                    t.chain.push(i),
                    0 !== t.state && a(s, t),
                    i.promise
                  );
                }),
                  (this.catch = function (e) {
                    return this.then(void 0, e);
                  }));
                try {
                  e.call(
                    void 0,
                    function (e) {
                      c.call(t, e);
                    },
                    function (e) {
                      d.call(t, e);
                    },
                  );
                } catch (e) {
                  d.call(t, e);
                }
              }
              n = (function () {
                var e, n, i;
                function r(e, t) {
                  ((this.fn = e), (this.self = t), (this.next = void 0));
                }
                return {
                  add: function (t, a) {
                    ((i = new r(t, a)),
                      n ? (n.next = i) : (e = i),
                      (n = i),
                      (i = void 0));
                  },
                  drain: function () {
                    var i = e;
                    for (e = n = t = void 0; i; )
                      (i.fn.call(i.self), (i = i.next));
                  },
                };
              })();
              var m = e({}, "constructor", h, !1);
              return (
                (h.prototype = m),
                e(m, "__NPO__", 0, !1),
                e(h, "resolve", function (e) {
                  return e && "object" == typeof e && 1 === e.__NPO__
                    ? e
                    : new this(function (t, n) {
                        if ("function" != typeof t || "function" != typeof n)
                          throw TypeError("Not a function");
                        t(e);
                      });
                }),
                e(h, "reject", function (e) {
                  return new this(function (t, n) {
                    if ("function" != typeof t || "function" != typeof n)
                      throw TypeError("Not a function");
                    n(e);
                  });
                }),
                e(h, "all", function (e) {
                  var t = this;
                  return "[object Array]" != i.call(e)
                    ? t.reject(TypeError("Not an array"))
                    : 0 === e.length
                      ? t.resolve([])
                      : new t(function (n, i) {
                          if ("function" != typeof n || "function" != typeof i)
                            throw TypeError("Not a function");
                          var r = e.length,
                            a = Array(r),
                            o = 0;
                          u(
                            t,
                            e,
                            function (e, t) {
                              ((a[e] = t), ++o === r && n(a));
                            },
                            i,
                          );
                        });
                }),
                e(h, "race", function (e) {
                  var t = this;
                  return "[object Array]" != i.call(e)
                    ? t.reject(TypeError("Not an array"))
                    : new t(function (n, i) {
                        if ("function" != typeof n || "function" != typeof i)
                          throw TypeError("Not a function");
                        u(
                          t,
                          e,
                          function (e, t) {
                            n(t);
                          },
                          i,
                        );
                      });
                }),
                h
              );
            }),
              ((n = k)[(t = "Promise")] = n[t] || i()),
              e.exports && (e.exports = n[t]));
          }),
          _((A = { exports: {} }), A.exports),
          A.exports),
        O = new WeakMap();
      function I(e, t, n) {
        var i = O.get(e.element) || {};
        (t in i || (i[t] = []), i[t].push(n), O.set(e.element, i));
      }
      function j(e, t) {
        return (O.get(e.element) || {})[t] || [];
      }
      function D(e, t, n) {
        var i = O.get(e.element) || {};
        if (!i[t]) return !0;
        if (!n) return ((i[t] = []), O.set(e.element, i), !0);
        var r = i[t].indexOf(n);
        return (
          -1 !== r && i[t].splice(r, 1),
          O.set(e.element, i),
          i[t] && 0 === i[t].length
        );
      }
      function q(e) {
        if ("string" == typeof e)
          try {
            e = JSON.parse(e);
          } catch (e) {
            return (console.warn(e), {});
          }
        return e;
      }
      function z(e, t, n) {
        if (e.element.contentWindow && e.element.contentWindow.postMessage) {
          var i = { method: t };
          void 0 !== n && (i.value = n);
          var r = parseFloat(
            navigator.userAgent.toLowerCase().replace(/^.*msie (\d+).*$/, "$1"),
          );
          (r >= 8 && r < 10 && (i = JSON.stringify(i)),
            e.element.contentWindow.postMessage(i, e.origin));
        }
      }
      function N(e, t) {
        var n,
          i = [];
        if ((t = q(t)).event) {
          if ("error" === t.event)
            j(e, t.data.method).forEach(function (n) {
              var i = new Error(t.data.message);
              ((i.name = t.data.name), n.reject(i), D(e, t.data.method, n));
            });
          ((i = j(e, "event:".concat(t.event))), (n = t.data));
        } else if (t.method) {
          var r = (function (e, t) {
            var n = j(e, t);
            if (n.length < 1) return !1;
            var i = n.shift();
            return (D(e, t, i), i);
          })(e, t.method);
          r && (i.push(r), (n = t.value));
        }
        i.forEach(function (t) {
          try {
            if ("function" == typeof t) return void t.call(e, n);
            t.resolve(n);
          } catch (e) {}
        });
      }
      var F = [
        "autopause",
        "autoplay",
        "background",
        "byline",
        "color",
        "colors",
        "controls",
        "dnt",
        "height",
        "id",
        "interactive_params",
        "keyboard",
        "loop",
        "maxheight",
        "maxwidth",
        "muted",
        "playsinline",
        "portrait",
        "responsive",
        "speed",
        "texttrack",
        "title",
        "transparent",
        "url",
        "width",
      ];
      function B(e) {
        var t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return F.reduce(function (t, n) {
          var i = e.getAttribute("data-vimeo-".concat(n));
          return ((i || "" === i) && (t[n] = "" === i ? 1 : i), t);
        }, t);
      }
      function R(e, t) {
        var n = e.html;
        if (!t) throw new TypeError("An element must be provided");
        if (null !== t.getAttribute("data-vimeo-initialized"))
          return t.querySelector("iframe");
        var i = document.createElement("div");
        return (
          (i.innerHTML = n),
          t.appendChild(i.firstChild),
          t.setAttribute("data-vimeo-initialized", "true"),
          t.querySelector("iframe")
        );
      }
      function $(e) {
        var t =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          n = arguments.length > 2 ? arguments[2] : void 0;
        return new Promise(function (i, r) {
          if (!S(e))
            throw new TypeError("“".concat(e, "” is not a vimeo.com url."));
          var a = "https://vimeo.com/api/oembed.json?url=".concat(
            encodeURIComponent(e),
          );
          for (var o in t)
            t.hasOwnProperty(o) &&
              (a += "&".concat(o, "=").concat(encodeURIComponent(t[o])));
          var s =
            "XDomainRequest" in window
              ? new XDomainRequest()
              : new XMLHttpRequest();
          (s.open("GET", a, !0),
            (s.onload = function () {
              if (404 !== s.status)
                if (403 !== s.status)
                  try {
                    var t = JSON.parse(s.responseText);
                    if (403 === t.domain_status_code)
                      return (
                        R(t, n),
                        void r(new Error("“".concat(e, "” is not embeddable.")))
                      );
                    i(t);
                  } catch (e) {
                    r(e);
                  }
                else r(new Error("“".concat(e, "” is not embeddable.")));
              else r(new Error("“".concat(e, "” was not found.")));
            }),
            (s.onerror = function () {
              var e = s.status ? " (".concat(s.status, ")") : "";
              r(
                new Error(
                  "There was an error fetching the embed code from Vimeo".concat(
                    e,
                    ".",
                  ),
                ),
              );
            }),
            s.send());
        });
      }
      var H = {
          role: "viewer",
          autoPlayMuted: !0,
          allowedDrift: 0.3,
          maxAllowedDrift: 1,
          minCheckInterval: 0.1,
          maxRateAdjustment: 0.2,
          maxTimeToCatchUp: 1,
        },
        V = (function (e) {
          !(function (e, t) {
            if ("function" != typeof t && null !== t)
              throw new TypeError(
                "Super expression must either be null or a function",
              );
            ((e.prototype = Object.create(t && t.prototype, {
              constructor: { value: e, writable: !0, configurable: !0 },
            })),
              Object.defineProperty(e, "prototype", { writable: !1 }),
              t && f(e, t));
          })(c, e);
          var t,
            n,
            i,
            o = y(c);
          function c(e, t) {
            var n,
              i =
                arguments.length > 2 && void 0 !== arguments[2]
                  ? arguments[2]
                  : {},
              d = arguments.length > 3 ? arguments[3] : void 0;
            return (
              l(this, c),
              u(g((n = o.call(this))), "logger", void 0),
              u(g(n), "speedAdjustment", 0),
              u(
                g(n),
                "adjustSpeed",
                (function () {
                  var e = s(
                    a().mark(function e(t, i) {
                      var r;
                      return a().wrap(function (e) {
                        for (;;)
                          switch ((e.prev = e.next)) {
                            case 0:
                              if (n.speedAdjustment !== i) {
                                e.next = 2;
                                break;
                              }
                              return e.abrupt("return");
                            case 2:
                              return ((e.next = 4), t.getPlaybackRate());
                            case 4:
                              return (
                                (e.t0 = e.sent),
                                (e.t1 = n.speedAdjustment),
                                (e.t2 = e.t0 - e.t1),
                                (e.t3 = i),
                                (r = e.t2 + e.t3),
                                n.log("New playbackRate:  ".concat(r)),
                                (e.next = 12),
                                t.setPlaybackRate(r)
                              );
                            case 12:
                              n.speedAdjustment = i;
                            case 13:
                            case "end":
                              return e.stop();
                          }
                      }, e);
                    }),
                  );
                  return function (t, n) {
                    return e.apply(this, arguments);
                  };
                })(),
              ),
              (n.logger = d),
              n.init(t, e, r(r({}, H), i)),
              n
            );
          }
          return (
            d(c, [
              {
                key: "disconnect",
                value: function () {
                  this.dispatchEvent(new Event("disconnect"));
                },
              },
              {
                key: "init",
                value:
                  ((i = s(
                    a().mark(function e(t, n, i) {
                      var r,
                        o,
                        s,
                        l = this;
                      return a().wrap(
                        function (e) {
                          for (;;)
                            switch ((e.prev = e.next)) {
                              case 0:
                                return (
                                  (e.next = 2),
                                  this.waitForTOReadyState(t, "open")
                                );
                              case 2:
                                if ("viewer" !== i.role) {
                                  e.next = 10;
                                  break;
                                }
                                return (
                                  (e.next = 5),
                                  this.updatePlayer(t, n, i)
                                );
                              case 5:
                                ((r = L(t, "change", function () {
                                  return l.updatePlayer(t, n, i);
                                })),
                                  (o = this.maintainPlaybackPosition(t, n, i)),
                                  this.addEventListener(
                                    "disconnect",
                                    function () {
                                      (o.cancel(), r.cancel());
                                    },
                                  ),
                                  (e.next = 14));
                                break;
                              case 10:
                                return (
                                  (e.next = 12),
                                  this.updateTimingObject(t, n)
                                );
                              case 12:
                                ((s = L(
                                  n,
                                  ["seeked", "play", "pause", "ratechange"],
                                  function () {
                                    return l.updateTimingObject(t, n);
                                  },
                                  "on",
                                  "off",
                                )),
                                  this.addEventListener(
                                    "disconnect",
                                    function () {
                                      return s.cancel();
                                    },
                                  ));
                              case 14:
                              case "end":
                                return e.stop();
                            }
                        },
                        e,
                        this,
                      );
                    }),
                  )),
                  function (e, t, n) {
                    return i.apply(this, arguments);
                  }),
              },
              {
                key: "updateTimingObject",
                value:
                  ((n = s(
                    a().mark(function e(t, n) {
                      return a().wrap(function (e) {
                        for (;;)
                          switch ((e.prev = e.next)) {
                            case 0:
                              return (
                                (e.t0 = t),
                                (e.next = 3),
                                n.getCurrentTime()
                              );
                            case 3:
                              return (
                                (e.t1 = e.sent),
                                (e.next = 6),
                                n.getPaused()
                              );
                            case 6:
                              if (!e.sent) {
                                e.next = 10;
                                break;
                              }
                              ((e.t2 = 0), (e.next = 13));
                              break;
                            case 10:
                              return ((e.next = 12), n.getPlaybackRate());
                            case 12:
                              e.t2 = e.sent;
                            case 13:
                              ((e.t3 = e.t2),
                                (e.t4 = { position: e.t1, velocity: e.t3 }),
                                e.t0.update.call(e.t0, e.t4));
                            case 16:
                            case "end":
                              return e.stop();
                          }
                      }, e);
                    }),
                  )),
                  function (e, t) {
                    return n.apply(this, arguments);
                  }),
              },
              {
                key: "updatePlayer",
                value:
                  ((t = s(
                    a().mark(function e(t, n, i) {
                      var r, o, l;
                      return a().wrap(
                        function (e) {
                          for (;;)
                            switch ((e.prev = e.next)) {
                              case 0:
                                if (
                                  ((r = t.query()),
                                  (o = r.position),
                                  (l = r.velocity),
                                  "number" == typeof o && n.setCurrentTime(o),
                                  "number" != typeof l)
                                ) {
                                  e.next = 25;
                                  break;
                                }
                                if (0 !== l) {
                                  e.next = 11;
                                  break;
                                }
                                return ((e.next = 6), n.getPaused());
                              case 6:
                                if (((e.t0 = e.sent), !1 !== e.t0)) {
                                  e.next = 9;
                                  break;
                                }
                                n.pause();
                              case 9:
                                e.next = 25;
                                break;
                              case 11:
                                if (!(l > 0)) {
                                  e.next = 25;
                                  break;
                                }
                                return ((e.next = 14), n.getPaused());
                              case 14:
                                if (((e.t1 = e.sent), !0 !== e.t1)) {
                                  e.next = 19;
                                  break;
                                }
                                return (
                                  (e.next = 18),
                                  n.play().catch(
                                    (function () {
                                      var e = s(
                                        a().mark(function e(t) {
                                          return a().wrap(function (e) {
                                            for (;;)
                                              switch ((e.prev = e.next)) {
                                                case 0:
                                                  if (
                                                    "NotAllowedError" !==
                                                      t.name ||
                                                    !i.autoPlayMuted
                                                  ) {
                                                    e.next = 5;
                                                    break;
                                                  }
                                                  return (
                                                    (e.next = 3),
                                                    n.setMuted(!0)
                                                  );
                                                case 3:
                                                  return (
                                                    (e.next = 5),
                                                    n
                                                      .play()
                                                      .catch(function (e) {
                                                        return console.error(
                                                          "Couldn't play the video from TimingSrcConnector. Error:",
                                                          e,
                                                        );
                                                      })
                                                  );
                                                case 5:
                                                case "end":
                                                  return e.stop();
                                              }
                                          }, e);
                                        }),
                                      );
                                      return function (t) {
                                        return e.apply(this, arguments);
                                      };
                                    })(),
                                  )
                                );
                              case 18:
                                this.updatePlayer(t, n, i);
                              case 19:
                                return ((e.next = 21), n.getPlaybackRate());
                              case 21:
                                if (
                                  ((e.t2 = e.sent), (e.t3 = l), e.t2 === e.t3)
                                ) {
                                  e.next = 25;
                                  break;
                                }
                                n.setPlaybackRate(l);
                              case 25:
                              case "end":
                                return e.stop();
                            }
                        },
                        e,
                        this,
                      );
                    }),
                  )),
                  function (e, n, i) {
                    return t.apply(this, arguments);
                  }),
              },
              {
                key: "maintainPlaybackPosition",
                value: function (e, t, n) {
                  var i = this,
                    r = n.allowedDrift,
                    o = n.maxAllowedDrift,
                    l = n.minCheckInterval,
                    c = n.maxRateAdjustment,
                    d = n.maxTimeToCatchUp,
                    u = 1e3 * Math.min(d, Math.max(l, o)),
                    p = (function () {
                      var n = s(
                        a().mark(function n() {
                          var s, l, u, p, f;
                          return a().wrap(function (n) {
                            for (;;)
                              switch ((n.prev = n.next)) {
                                case 0:
                                  if (
                                    ((n.t0 = 0 === e.query().velocity), n.t0)
                                  ) {
                                    n.next = 6;
                                    break;
                                  }
                                  return ((n.next = 4), t.getPaused());
                                case 4:
                                  ((n.t1 = n.sent), (n.t0 = !0 === n.t1));
                                case 6:
                                  if (!n.t0) {
                                    n.next = 8;
                                    break;
                                  }
                                  return n.abrupt("return");
                                case 8:
                                  return (
                                    (n.t2 = e.query().position),
                                    (n.next = 11),
                                    t.getCurrentTime()
                                  );
                                case 11:
                                  if (
                                    ((n.t3 = n.sent),
                                    (s = n.t2 - n.t3),
                                    (l = Math.abs(s)),
                                    i.log("Drift: ".concat(s)),
                                    !(l > o))
                                  ) {
                                    n.next = 22;
                                    break;
                                  }
                                  return ((n.next = 18), i.adjustSpeed(t, 0));
                                case 18:
                                  (t.setCurrentTime(e.query().position),
                                    i.log("Resync by currentTime"),
                                    (n.next = 29));
                                  break;
                                case 22:
                                  if (!(l > r)) {
                                    n.next = 29;
                                    break;
                                  }
                                  return (
                                    (f =
                                      (u = l / d) < (p = c) ? (p - u) / 2 : p),
                                    (n.next = 28),
                                    i.adjustSpeed(t, f * Math.sign(s))
                                  );
                                case 28:
                                  i.log("Resync by playbackRate");
                                case 29:
                                case "end":
                                  return n.stop();
                              }
                          }, n);
                        }),
                      );
                      return function () {
                        return n.apply(this, arguments);
                      };
                    })(),
                    f = setInterval(function () {
                      return p();
                    }, u);
                  return {
                    cancel: function () {
                      return clearInterval(f);
                    },
                  };
                },
              },
              {
                key: "log",
                value: function (e) {
                  var t;
                  null === (t = this.logger) ||
                    void 0 === t ||
                    t.call(this, "TimingSrcConnector: ".concat(e));
                },
              },
              {
                key: "waitForTOReadyState",
                value: function (e, t) {
                  return new Promise(function (n) {
                    !(function i() {
                      e.readyState === t
                        ? n()
                        : e.addEventListener("readystatechange", i, {
                            once: !0,
                          });
                    })();
                  });
                },
              },
            ]),
            c
          );
        })(v(EventTarget)),
        G = new WeakMap(),
        Y = new WeakMap(),
        W = {},
        X = (function () {
          function e(t) {
            var n = this,
              i =
                arguments.length > 1 && void 0 !== arguments[1]
                  ? arguments[1]
                  : {};
            if (
              (l(this, e),
              window.jQuery &&
                t instanceof jQuery &&
                (t.length > 1 &&
                  window.console &&
                  console.warn &&
                  console.warn(
                    "A jQuery object with multiple elements was passed, using the first element.",
                  ),
                (t = t[0])),
              "undefined" != typeof document &&
                "string" == typeof t &&
                (t = document.getElementById(t)),
              !(function (e) {
                return Boolean(
                  e &&
                  1 === e.nodeType &&
                  "nodeName" in e &&
                  e.ownerDocument &&
                  e.ownerDocument.defaultView,
                );
              })(t))
            )
              throw new TypeError(
                "You must pass either a valid element or a valid id.",
              );
            if ("IFRAME" !== t.nodeName) {
              var r = t.querySelector("iframe");
              r && (t = r);
            }
            if ("IFRAME" === t.nodeName && !S(t.getAttribute("src") || ""))
              throw new Error("The player element passed isn’t a Vimeo embed.");
            if (G.has(t)) return G.get(t);
            ((this._window = t.ownerDocument.defaultView),
              (this.element = t),
              (this.origin = "*"));
            var a = new P(function (e, r) {
              if (
                ((n._onMessage = function (t) {
                  if (S(t.origin) && n.element.contentWindow === t.source) {
                    "*" === n.origin && (n.origin = t.origin);
                    var i = q(t.data);
                    if (
                      i &&
                      "error" === i.event &&
                      i.data &&
                      "ready" === i.data.method
                    ) {
                      var a = new Error(i.data.message);
                      return ((a.name = i.data.name), void r(a));
                    }
                    var o = i && "ready" === i.event,
                      s = i && "ping" === i.method;
                    if (o || s)
                      return (
                        n.element.setAttribute("data-ready", "true"),
                        void e()
                      );
                    N(n, i);
                  }
                }),
                n._window.addEventListener("message", n._onMessage),
                "IFRAME" !== n.element.nodeName)
              ) {
                var a = B(t, i);
                $(T(a), a, t)
                  .then(function (e) {
                    var i,
                      r,
                      a,
                      o = R(e, t);
                    return (
                      (n.element = o),
                      (n._originalElement = t),
                      (i = t),
                      (r = o),
                      (a = O.get(i)),
                      O.set(r, a),
                      O.delete(i),
                      G.set(n.element, n),
                      e
                    );
                  })
                  .catch(r);
              }
            });
            if (
              (Y.set(this, a),
              G.set(this.element, this),
              "IFRAME" === this.element.nodeName && z(this, "ping"),
              W.isEnabled)
            ) {
              var o = function () {
                return W.exit();
              };
              ((this.fullscreenchangeHandler = function () {
                (W.isFullscreen
                  ? I(n, "event:exitFullscreen", o)
                  : D(n, "event:exitFullscreen", o),
                  n.ready().then(function () {
                    z(n, "fullscreenchange", W.isFullscreen);
                  }));
              }),
                W.on("fullscreenchange", this.fullscreenchangeHandler));
            }
            return this;
          }
          var t;
          return (
            d(e, [
              {
                key: "callMethod",
                value: function (e) {
                  var t = this,
                    n =
                      arguments.length > 1 && void 0 !== arguments[1]
                        ? arguments[1]
                        : {};
                  return new P(function (i, r) {
                    return t
                      .ready()
                      .then(function () {
                        (I(t, e, { resolve: i, reject: r }), z(t, e, n));
                      })
                      .catch(r);
                  });
                },
              },
              {
                key: "get",
                value: function (e) {
                  var t = this;
                  return new P(function (n, i) {
                    return (
                      (e = E(e, "get")),
                      t
                        .ready()
                        .then(function () {
                          (I(t, e, { resolve: n, reject: i }), z(t, e));
                        })
                        .catch(i)
                    );
                  });
                },
              },
              {
                key: "set",
                value: function (e, t) {
                  var n = this;
                  return new P(function (i, r) {
                    if (((e = E(e, "set")), null == t))
                      throw new TypeError("There must be a value to set.");
                    return n
                      .ready()
                      .then(function () {
                        (I(n, e, { resolve: i, reject: r }), z(n, e, t));
                      })
                      .catch(r);
                  });
                },
              },
              {
                key: "on",
                value: function (e, t) {
                  if (!e) throw new TypeError("You must pass an event name.");
                  if (!t)
                    throw new TypeError("You must pass a callback function.");
                  if ("function" != typeof t)
                    throw new TypeError("The callback must be a function.");
                  (0 === j(this, "event:".concat(e)).length &&
                    this.callMethod("addEventListener", e).catch(
                      function () {},
                    ),
                    I(this, "event:".concat(e), t));
                },
              },
              {
                key: "off",
                value: function (e, t) {
                  if (!e) throw new TypeError("You must pass an event name.");
                  if (t && "function" != typeof t)
                    throw new TypeError("The callback must be a function.");
                  D(this, "event:".concat(e), t) &&
                    this.callMethod("removeEventListener", e).catch(
                      function (e) {},
                    );
                },
              },
              {
                key: "loadVideo",
                value: function (e) {
                  return this.callMethod("loadVideo", e);
                },
              },
              {
                key: "ready",
                value: function () {
                  var e =
                    Y.get(this) ||
                    new P(function (e, t) {
                      t(new Error("Unknown player. Probably unloaded."));
                    });
                  return P.resolve(e);
                },
              },
              {
                key: "addCuePoint",
                value: function (e) {
                  var t =
                    arguments.length > 1 && void 0 !== arguments[1]
                      ? arguments[1]
                      : {};
                  return this.callMethod("addCuePoint", { time: e, data: t });
                },
              },
              {
                key: "removeCuePoint",
                value: function (e) {
                  return this.callMethod("removeCuePoint", e);
                },
              },
              {
                key: "enableTextTrack",
                value: function (e, t) {
                  if (!e) throw new TypeError("You must pass a language.");
                  return this.callMethod("enableTextTrack", {
                    language: e,
                    kind: t,
                  });
                },
              },
              {
                key: "disableTextTrack",
                value: function () {
                  return this.callMethod("disableTextTrack");
                },
              },
              {
                key: "pause",
                value: function () {
                  return this.callMethod("pause");
                },
              },
              {
                key: "play",
                value: function () {
                  return this.callMethod("play");
                },
              },
              {
                key: "requestFullscreen",
                value: function () {
                  return W.isEnabled
                    ? W.request(this.element)
                    : this.callMethod("requestFullscreen");
                },
              },
              {
                key: "exitFullscreen",
                value: function () {
                  return W.isEnabled
                    ? W.exit()
                    : this.callMethod("exitFullscreen");
                },
              },
              {
                key: "getFullscreen",
                value: function () {
                  return W.isEnabled
                    ? P.resolve(W.isFullscreen)
                    : this.get("fullscreen");
                },
              },
              {
                key: "requestPictureInPicture",
                value: function () {
                  return this.callMethod("requestPictureInPicture");
                },
              },
              {
                key: "exitPictureInPicture",
                value: function () {
                  return this.callMethod("exitPictureInPicture");
                },
              },
              {
                key: "getPictureInPicture",
                value: function () {
                  return this.get("pictureInPicture");
                },
              },
              {
                key: "remotePlaybackPrompt",
                value: function () {
                  return this.callMethod("remotePlaybackPrompt");
                },
              },
              {
                key: "unload",
                value: function () {
                  return this.callMethod("unload");
                },
              },
              {
                key: "destroy",
                value: function () {
                  var e = this;
                  return new P(function (t) {
                    if (
                      (Y.delete(e),
                      G.delete(e.element),
                      e._originalElement &&
                        (G.delete(e._originalElement),
                        e._originalElement.removeAttribute(
                          "data-vimeo-initialized",
                        )),
                      e.element &&
                        "IFRAME" === e.element.nodeName &&
                        e.element.parentNode &&
                        (e.element.parentNode.parentNode &&
                        e._originalElement &&
                        e._originalElement !== e.element.parentNode
                          ? e.element.parentNode.parentNode.removeChild(
                              e.element.parentNode,
                            )
                          : e.element.parentNode.removeChild(e.element)),
                      e.element &&
                        "DIV" === e.element.nodeName &&
                        e.element.parentNode)
                    ) {
                      e.element.removeAttribute("data-vimeo-initialized");
                      var n = e.element.querySelector("iframe");
                      n &&
                        n.parentNode &&
                        (n.parentNode.parentNode &&
                        e._originalElement &&
                        e._originalElement !== n.parentNode
                          ? n.parentNode.parentNode.removeChild(n.parentNode)
                          : n.parentNode.removeChild(n));
                    }
                    (e._window.removeEventListener("message", e._onMessage),
                      W.isEnabled &&
                        W.off("fullscreenchange", e.fullscreenchangeHandler),
                      t());
                  });
                },
              },
              {
                key: "getAutopause",
                value: function () {
                  return this.get("autopause");
                },
              },
              {
                key: "setAutopause",
                value: function (e) {
                  return this.set("autopause", e);
                },
              },
              {
                key: "getBuffered",
                value: function () {
                  return this.get("buffered");
                },
              },
              {
                key: "getCameraProps",
                value: function () {
                  return this.get("cameraProps");
                },
              },
              {
                key: "setCameraProps",
                value: function (e) {
                  return this.set("cameraProps", e);
                },
              },
              {
                key: "getChapters",
                value: function () {
                  return this.get("chapters");
                },
              },
              {
                key: "getCurrentChapter",
                value: function () {
                  return this.get("currentChapter");
                },
              },
              {
                key: "getColor",
                value: function () {
                  return this.get("color");
                },
              },
              {
                key: "getColors",
                value: function () {
                  return P.all([
                    this.get("colorOne"),
                    this.get("colorTwo"),
                    this.get("colorThree"),
                    this.get("colorFour"),
                  ]);
                },
              },
              {
                key: "setColor",
                value: function (e) {
                  return this.set("color", e);
                },
              },
              {
                key: "setColors",
                value: function (e) {
                  if (!Array.isArray(e))
                    return new P(function (e, t) {
                      return t(new TypeError("Argument must be an array."));
                    });
                  var t = new P(function (e) {
                      return e(null);
                    }),
                    n = [
                      e[0] ? this.set("colorOne", e[0]) : t,
                      e[1] ? this.set("colorTwo", e[1]) : t,
                      e[2] ? this.set("colorThree", e[2]) : t,
                      e[3] ? this.set("colorFour", e[3]) : t,
                    ];
                  return P.all(n);
                },
              },
              {
                key: "getCuePoints",
                value: function () {
                  return this.get("cuePoints");
                },
              },
              {
                key: "getCurrentTime",
                value: function () {
                  return this.get("currentTime");
                },
              },
              {
                key: "setCurrentTime",
                value: function (e) {
                  return this.set("currentTime", e);
                },
              },
              {
                key: "getDuration",
                value: function () {
                  return this.get("duration");
                },
              },
              {
                key: "getEnded",
                value: function () {
                  return this.get("ended");
                },
              },
              {
                key: "getLoop",
                value: function () {
                  return this.get("loop");
                },
              },
              {
                key: "setLoop",
                value: function (e) {
                  return this.set("loop", e);
                },
              },
              {
                key: "setMuted",
                value: function (e) {
                  return this.set("muted", e);
                },
              },
              {
                key: "getMuted",
                value: function () {
                  return this.get("muted");
                },
              },
              {
                key: "getPaused",
                value: function () {
                  return this.get("paused");
                },
              },
              {
                key: "getPlaybackRate",
                value: function () {
                  return this.get("playbackRate");
                },
              },
              {
                key: "setPlaybackRate",
                value: function (e) {
                  return this.set("playbackRate", e);
                },
              },
              {
                key: "getPlayed",
                value: function () {
                  return this.get("played");
                },
              },
              {
                key: "getQualities",
                value: function () {
                  return this.get("qualities");
                },
              },
              {
                key: "getQuality",
                value: function () {
                  return this.get("quality");
                },
              },
              {
                key: "setQuality",
                value: function (e) {
                  return this.set("quality", e);
                },
              },
              {
                key: "getRemotePlaybackAvailability",
                value: function () {
                  return this.get("remotePlaybackAvailability");
                },
              },
              {
                key: "getRemotePlaybackState",
                value: function () {
                  return this.get("remotePlaybackState");
                },
              },
              {
                key: "getSeekable",
                value: function () {
                  return this.get("seekable");
                },
              },
              {
                key: "getSeeking",
                value: function () {
                  return this.get("seeking");
                },
              },
              {
                key: "getTextTracks",
                value: function () {
                  return this.get("textTracks");
                },
              },
              {
                key: "getVideoEmbedCode",
                value: function () {
                  return this.get("videoEmbedCode");
                },
              },
              {
                key: "getVideoId",
                value: function () {
                  return this.get("videoId");
                },
              },
              {
                key: "getVideoTitle",
                value: function () {
                  return this.get("videoTitle");
                },
              },
              {
                key: "getVideoWidth",
                value: function () {
                  return this.get("videoWidth");
                },
              },
              {
                key: "getVideoHeight",
                value: function () {
                  return this.get("videoHeight");
                },
              },
              {
                key: "getVideoUrl",
                value: function () {
                  return this.get("videoUrl");
                },
              },
              {
                key: "getVolume",
                value: function () {
                  return this.get("volume");
                },
              },
              {
                key: "setVolume",
                value: function (e) {
                  return this.set("volume", e);
                },
              },
              {
                key: "setTimingSrc",
                value:
                  ((t = s(
                    a().mark(function e(t, n) {
                      var i,
                        r = this;
                      return a().wrap(
                        function (e) {
                          for (;;)
                            switch ((e.prev = e.next)) {
                              case 0:
                                if (t) {
                                  e.next = 2;
                                  break;
                                }
                                throw new TypeError(
                                  "A Timing Object must be provided.",
                                );
                              case 2:
                                return ((e.next = 4), this.ready());
                              case 4:
                                return (
                                  (i = new V(this, t, n)),
                                  z(this, "notifyTimingObjectConnect"),
                                  i.addEventListener("disconnect", function () {
                                    return z(r, "notifyTimingObjectDisconnect");
                                  }),
                                  e.abrupt("return", i)
                                );
                              case 8:
                              case "end":
                                return e.stop();
                            }
                        },
                        e,
                        this,
                      );
                    }),
                  )),
                  function (e, n) {
                    return t.apply(this, arguments);
                  }),
              },
            ]),
            e
          );
        })();
      b ||
        ((W = (function () {
          var e = (function () {
              for (
                var e,
                  t = [
                    [
                      "requestFullscreen",
                      "exitFullscreen",
                      "fullscreenElement",
                      "fullscreenEnabled",
                      "fullscreenchange",
                      "fullscreenerror",
                    ],
                    [
                      "webkitRequestFullscreen",
                      "webkitExitFullscreen",
                      "webkitFullscreenElement",
                      "webkitFullscreenEnabled",
                      "webkitfullscreenchange",
                      "webkitfullscreenerror",
                    ],
                    [
                      "webkitRequestFullScreen",
                      "webkitCancelFullScreen",
                      "webkitCurrentFullScreenElement",
                      "webkitCancelFullScreen",
                      "webkitfullscreenchange",
                      "webkitfullscreenerror",
                    ],
                    [
                      "mozRequestFullScreen",
                      "mozCancelFullScreen",
                      "mozFullScreenElement",
                      "mozFullScreenEnabled",
                      "mozfullscreenchange",
                      "mozfullscreenerror",
                    ],
                    [
                      "msRequestFullscreen",
                      "msExitFullscreen",
                      "msFullscreenElement",
                      "msFullscreenEnabled",
                      "MSFullscreenChange",
                      "MSFullscreenError",
                    ],
                  ],
                  n = 0,
                  i = t.length,
                  r = {};
                n < i;
                n++
              )
                if ((e = t[n]) && e[1] in document) {
                  for (n = 0; n < e.length; n++) r[t[0][n]] = e[n];
                  return r;
                }
              return !1;
            })(),
            t = {
              fullscreenchange: e.fullscreenchange,
              fullscreenerror: e.fullscreenerror,
            },
            n = {
              request: function (t) {
                return new Promise(function (i, r) {
                  var a = function e() {
                    (n.off("fullscreenchange", e), i());
                  };
                  n.on("fullscreenchange", a);
                  var o = (t = t || document.documentElement)[
                    e.requestFullscreen
                  ]();
                  o instanceof Promise && o.then(a).catch(r);
                });
              },
              exit: function () {
                return new Promise(function (t, i) {
                  if (n.isFullscreen) {
                    var r = function e() {
                      (n.off("fullscreenchange", e), t());
                    };
                    n.on("fullscreenchange", r);
                    var a = document[e.exitFullscreen]();
                    a instanceof Promise && a.then(r).catch(i);
                  } else t();
                });
              },
              on: function (e, n) {
                var i = t[e];
                i && document.addEventListener(i, n);
              },
              off: function (e, n) {
                var i = t[e];
                i && document.removeEventListener(i, n);
              },
            };
          return (
            Object.defineProperties(n, {
              isFullscreen: {
                get: function () {
                  return Boolean(document[e.fullscreenElement]);
                },
              },
              element: {
                enumerable: !0,
                get: function () {
                  return document[e.fullscreenElement];
                },
              },
              isEnabled: {
                enumerable: !0,
                get: function () {
                  return Boolean(document[e.fullscreenEnabled]);
                },
              },
            }),
            n
          );
        })()),
        (function () {
          var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : document,
            t = [].slice.call(
              e.querySelectorAll("[data-vimeo-id], [data-vimeo-url]"),
            ),
            n = function (e) {
              "console" in window &&
                console.error &&
                console.error(
                  "There was an error creating an embed: ".concat(e),
                );
            };
          t.forEach(function (e) {
            try {
              if (null !== e.getAttribute("data-vimeo-defer")) return;
              var t = B(e);
              $(T(t), t, e)
                .then(function (t) {
                  return R(t, e);
                })
                .catch(n);
            } catch (e) {
              n(e);
            }
          });
        })(),
        (function () {
          var e =
            arguments.length > 0 && void 0 !== arguments[0]
              ? arguments[0]
              : document;
          window.VimeoPlayerResizeEmbeds_ ||
            ((window.VimeoPlayerResizeEmbeds_ = !0),
            window.addEventListener("message", function (t) {
              if (S(t.origin) && t.data && "spacechange" === t.data.event)
                for (
                  var n = e.querySelectorAll("iframe"), i = 0;
                  i < n.length;
                  i++
                )
                  if (n[i].contentWindow === t.source) {
                    n[i].parentElement.style.paddingBottom = "".concat(
                      t.data.data[0].bottom,
                      "px",
                    );
                    break;
                  }
            }));
        })(),
        (function () {
          var e =
            arguments.length > 0 && void 0 !== arguments[0]
              ? arguments[0]
              : document;
          window.VimeoSeoMetadataAppended ||
            ((window.VimeoSeoMetadataAppended = !0),
            window.addEventListener("message", function (t) {
              if (S(t.origin)) {
                var n = q(t.data);
                if (n && "ready" === n.event)
                  for (
                    var i = e.querySelectorAll("iframe"), r = 0;
                    r < i.length;
                    r++
                  ) {
                    var a = i[r],
                      o = a.contentWindow === t.source;
                    x(a.src) &&
                      o &&
                      new X(a).callMethod(
                        "appendVideoMetadata",
                        window.location.href,
                      );
                  }
              }
            }));
        })(),
        (function () {
          var e =
            arguments.length > 0 && void 0 !== arguments[0]
              ? arguments[0]
              : document;
          if (!window.VimeoCheckedUrlTimeParam) {
            window.VimeoCheckedUrlTimeParam = !0;
            var t = function (e) {
              "console" in window &&
                console.error &&
                console.error(
                  "There was an error getting video Id: ".concat(e),
                );
            };
            window.addEventListener("message", function (n) {
              if (S(n.origin)) {
                var i = q(n.data);
                if (i && "ready" === i.event)
                  for (
                    var r = e.querySelectorAll("iframe"),
                      a = function () {
                        var e = r[o],
                          i = e.contentWindow === n.source;
                        if (x(e.src) && i) {
                          var a = new X(e);
                          a.getVideoId()
                            .then(function (e) {
                              var t = new RegExp(
                                "[?&]vimeo_t_".concat(e, "=([^&#]*)"),
                              ).exec(window.location.href);
                              if (t && t[1]) {
                                var n = decodeURI(t[1]);
                                a.setCurrentTime(n);
                              }
                            })
                            .catch(t);
                        }
                      },
                      o = 0;
                    o < r.length;
                    o++
                  )
                    a();
              }
            });
          }
        })());
      const U = X;
    },
    74302: function (e, t, n) {
      "use strict";
      var i =
        (this && this.__importDefault) ||
        function (e) {
          return e && e.__esModule ? e : { default: e };
        };
      Object.defineProperty(t, "__esModule", { value: !0 });
      var r,
        a = i(n(14847));
      (r = document.querySelectorAll(".c-boxesSec_swiper")).length &&
        r.forEach(function (e) {
          (0, a.default)({
            container: e,
            options: {
              spaceBetween: 24,
              grid: { rows: 2, fill: "row" },
              pagination: { el: ".swiper-pagination", type: "bullets" },
            },
          });
        });
      var o;
      (o = document.querySelector(".c-teamSec_swiper")) &&
        (0, a.default)({
          container: o,
          options: {
            spaceBetween: 20,
            pagination: { type: "bullets" },
            navigation: {
              nextEl: ".c-teamSec_swiperNext",
              prevEl: ".c-teamSec_swiperPrev",
            },
            breakpoints: { 991: { slidesPerView: 5, spaceBetween: 32 } },
          },
        });
      !(function () {
        var e = document.querySelector(".c-blogSec_swiper");
        e &&
          (0, a.default)({
            container: e,
            options: {
              spaceBetween: 16,
              pagination: { type: "bullets" },
              navigation: {
                nextEl: ".c-blogSec_swiperNext",
                prevEl: ".c-blogSec_swiperPrev",
              },
              breakpoints: {
                991: { slidesPerView: 2, spaceBetween: 20 },
                1200: { slidesPerView: 2, spaceBetween: 56 },
              },
            },
          });
      })();
      !(function () {
        var e = document.querySelector(".c-processSec_swiper");
        if (e) {
          var t = e.querySelector(".c-cardScope.-active"),
            n = Number(null == t ? void 0 : t.dataset.slide) || 0,
            i = (0, a.default)({
              container: e,
              options: {
                spaceBetween: 16,
                pagination: { type: "bullets" },
                breakpoints: { 991: { spaceBetween: 20 } },
              },
            });
          n && i.slideTo(n);
        }
      })();
    },
    75521: function (e, t, n) {
      "use strict";
      var i =
        (this && this.__importDefault) ||
        function (e) {
          return e && e.__esModule ? e : { default: e };
        };
      Object.defineProperty(t, "__esModule", { value: !0 });
      var r,
        a = i(n(30603));
      0 != (r = document.querySelectorAll(".f-group.-phone")).length &&
        r.forEach(function (e) {
          var t = e.querySelector(".f-input.-phone"),
            n = e.querySelector(".f-input.-fullNumber");
          if (t && n) {
            var i = (0, a.default)(t, {
              utilsScript:
                "https://cdn.jsdelivr.net/npm/intl-tel-input@18.2.1/build/js/utils.js",
              initialCountry: "PL",
              separateDialCode: !0,
            });
            (t.addEventListener("countrychange", function () {
              n.value = i.getNumber();
            }),
              t.addEventListener("change", function () {
                n.value = i.getNumber();
              }));
          }
        });
    },
    77678: function (e, t, n) {
      "use strict";
      var i =
        (this && this.__importDefault) ||
        function (e) {
          return e && e.__esModule ? e : { default: e };
        };
      Object.defineProperty(t, "__esModule", { value: !0 });
      var r = i(n(14847));
      !(function () {
        var e = document.querySelector(".c-articlesSec"),
          t = document.querySelector(".js-articlesFilters"),
          n = document.querySelector(".js-articlesList");
        if (t && n && e) {
          var i = t.querySelectorAll(".c-btn"),
            r = n.querySelectorAll(".js-article"),
            a = document.querySelector(".js-articleFeatured");
          i.forEach(function (t) {
            t.addEventListener("click", function () {
              var n = t.dataset.target;
              !t.classList.contains("-active") &&
                n &&
                (r.forEach(function (e) {
                  (e.classList.remove("-animated"),
                    "all" == n
                      ? (e.classList.add("-active"),
                        null == a || a.classList.add("-active"))
                      : (e.classList.remove("-active"),
                        null == a || a.classList.remove("-active"),
                        e.dataset.category == n && e.classList.add("-active")));
                }),
                i.forEach(function (e) {
                  e.classList.remove("-active");
                }),
                t.classList.add("-active"),
                e.scrollIntoView());
            });
          });
        }
      })();
      var a;
      (a = document.querySelector(".-blog .c-heroSec_swiper")) &&
        (0, r.default)({
          container: a,
          options: {
            spaceBetween: 24,
            slidesPerView: "auto",
            slidesOffsetBefore: 24,
            slidesOffsetAfter: 24,
            pagination: { type: "bullets" },
          },
        });
    },
    79244: (e, t, n) => {
      "use strict";
      function i(e) {
        if (null == e) return window;
        if ("[object Window]" !== e.toString()) {
          var t = e.ownerDocument;
          return (t && t.defaultView) || window;
        }
        return e;
      }
      function r(e) {
        return e instanceof i(e).Element || e instanceof Element;
      }
      function a(e) {
        return e instanceof i(e).HTMLElement || e instanceof HTMLElement;
      }
      function o(e) {
        return (
          "undefined" != typeof ShadowRoot &&
          (e instanceof i(e).ShadowRoot || e instanceof ShadowRoot)
        );
      }
      (n.r(t),
        n.d(t, {
          animateFill: () => yt,
          createSingleton: () => mt,
          default: () => Ct,
          delegate: () => gt,
          followCursor: () => St,
          hideAll: () => ft,
          inlinePositioning: () => xt,
          roundArrow: () => ye,
          sticky: () => Tt,
        }));
      var s = Math.max,
        l = Math.min,
        c = Math.round;
      function d() {
        var e = navigator.userAgentData;
        return null != e && e.brands && Array.isArray(e.brands)
          ? e.brands
              .map(function (e) {
                return e.brand + "/" + e.version;
              })
              .join(" ")
          : navigator.userAgent;
      }
      function u() {
        return !/^((?!chrome|android).)*safari/i.test(d());
      }
      function p(e, t, n) {
        (void 0 === t && (t = !1), void 0 === n && (n = !1));
        var o = e.getBoundingClientRect(),
          s = 1,
          l = 1;
        t &&
          a(e) &&
          ((s = (e.offsetWidth > 0 && c(o.width) / e.offsetWidth) || 1),
          (l = (e.offsetHeight > 0 && c(o.height) / e.offsetHeight) || 1));
        var d = (r(e) ? i(e) : window).visualViewport,
          p = !u() && n,
          f = (o.left + (p && d ? d.offsetLeft : 0)) / s,
          h = (o.top + (p && d ? d.offsetTop : 0)) / l,
          m = o.width / s,
          v = o.height / l;
        return {
          width: m,
          height: v,
          top: h,
          right: f + m,
          bottom: h + v,
          left: f,
          x: f,
          y: h,
        };
      }
      function f(e) {
        var t = i(e);
        return { scrollLeft: t.pageXOffset, scrollTop: t.pageYOffset };
      }
      function h(e) {
        return e ? (e.nodeName || "").toLowerCase() : null;
      }
      function m(e) {
        return ((r(e) ? e.ownerDocument : e.document) || window.document)
          .documentElement;
      }
      function v(e) {
        return p(m(e)).left + f(e).scrollLeft;
      }
      function g(e) {
        return i(e).getComputedStyle(e);
      }
      function y(e) {
        var t = g(e),
          n = t.overflow,
          i = t.overflowX,
          r = t.overflowY;
        return /auto|scroll|overlay|hidden/.test(n + r + i);
      }
      function w(e, t, n) {
        void 0 === n && (n = !1);
        var r,
          o,
          s = a(t),
          l =
            a(t) &&
            (function (e) {
              var t = e.getBoundingClientRect(),
                n = c(t.width) / e.offsetWidth || 1,
                i = c(t.height) / e.offsetHeight || 1;
              return 1 !== n || 1 !== i;
            })(t),
          d = m(t),
          u = p(e, l, n),
          g = { scrollLeft: 0, scrollTop: 0 },
          w = { x: 0, y: 0 };
        return (
          (s || (!s && !n)) &&
            (("body" !== h(t) || y(d)) &&
              (g =
                (r = t) !== i(r) && a(r)
                  ? { scrollLeft: (o = r).scrollLeft, scrollTop: o.scrollTop }
                  : f(r)),
            a(t)
              ? (((w = p(t, !0)).x += t.clientLeft), (w.y += t.clientTop))
              : d && (w.x = v(d))),
          {
            x: u.left + g.scrollLeft - w.x,
            y: u.top + g.scrollTop - w.y,
            width: u.width,
            height: u.height,
          }
        );
      }
      function b(e) {
        var t = p(e),
          n = e.offsetWidth,
          i = e.offsetHeight;
        return (
          Math.abs(t.width - n) <= 1 && (n = t.width),
          Math.abs(t.height - i) <= 1 && (i = t.height),
          { x: e.offsetLeft, y: e.offsetTop, width: n, height: i }
        );
      }
      function E(e) {
        return "html" === h(e)
          ? e
          : e.assignedSlot || e.parentNode || (o(e) ? e.host : null) || m(e);
      }
      function S(e) {
        return ["html", "body", "#document"].indexOf(h(e)) >= 0
          ? e.ownerDocument.body
          : a(e) && y(e)
            ? e
            : S(E(e));
      }
      function x(e, t) {
        var n;
        void 0 === t && (t = []);
        var r = S(e),
          a = r === (null == (n = e.ownerDocument) ? void 0 : n.body),
          o = i(r),
          s = a ? [o].concat(o.visualViewport || [], y(r) ? r : []) : r,
          l = t.concat(s);
        return a ? l : l.concat(x(E(s)));
      }
      function T(e) {
        return ["table", "td", "th"].indexOf(h(e)) >= 0;
      }
      function L(e) {
        return a(e) && "fixed" !== g(e).position ? e.offsetParent : null;
      }
      function C(e) {
        for (var t = i(e), n = L(e); n && T(n) && "static" === g(n).position; )
          n = L(n);
        return n &&
          ("html" === h(n) || ("body" === h(n) && "static" === g(n).position))
          ? t
          : n ||
              (function (e) {
                var t = /firefox/i.test(d());
                if (/Trident/i.test(d()) && a(e) && "fixed" === g(e).position)
                  return null;
                var n = E(e);
                for (
                  o(n) && (n = n.host);
                  a(n) && ["html", "body"].indexOf(h(n)) < 0;
                ) {
                  var i = g(n);
                  if (
                    "none" !== i.transform ||
                    "none" !== i.perspective ||
                    "paint" === i.contain ||
                    -1 !== ["transform", "perspective"].indexOf(i.willChange) ||
                    (t && "filter" === i.willChange) ||
                    (t && i.filter && "none" !== i.filter)
                  )
                    return n;
                  n = n.parentNode;
                }
                return null;
              })(e) ||
              t;
      }
      var M = "top",
        k = "bottom",
        _ = "right",
        A = "left",
        P = "auto",
        O = [M, k, _, A],
        I = "start",
        j = "end",
        D = "clippingParents",
        q = "viewport",
        z = "popper",
        N = "reference",
        F = O.reduce(function (e, t) {
          return e.concat([t + "-" + I, t + "-" + j]);
        }, []),
        B = [].concat(O, [P]).reduce(function (e, t) {
          return e.concat([t, t + "-" + I, t + "-" + j]);
        }, []),
        R = [
          "beforeRead",
          "read",
          "afterRead",
          "beforeMain",
          "main",
          "afterMain",
          "beforeWrite",
          "write",
          "afterWrite",
        ];
      function $(e) {
        var t = new Map(),
          n = new Set(),
          i = [];
        function r(e) {
          (n.add(e.name),
            []
              .concat(e.requires || [], e.requiresIfExists || [])
              .forEach(function (e) {
                if (!n.has(e)) {
                  var i = t.get(e);
                  i && r(i);
                }
              }),
            i.push(e));
        }
        return (
          e.forEach(function (e) {
            t.set(e.name, e);
          }),
          e.forEach(function (e) {
            n.has(e.name) || r(e);
          }),
          i
        );
      }
      var H = { placement: "bottom", modifiers: [], strategy: "absolute" };
      function V() {
        for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
          t[n] = arguments[n];
        return !t.some(function (e) {
          return !(e && "function" == typeof e.getBoundingClientRect);
        });
      }
      function G(e) {
        void 0 === e && (e = {});
        var t = e,
          n = t.defaultModifiers,
          i = void 0 === n ? [] : n,
          a = t.defaultOptions,
          o = void 0 === a ? H : a;
        return function (e, t, n) {
          void 0 === n && (n = o);
          var a,
            s,
            l = {
              placement: "bottom",
              orderedModifiers: [],
              options: Object.assign({}, H, o),
              modifiersData: {},
              elements: { reference: e, popper: t },
              attributes: {},
              styles: {},
            },
            c = [],
            d = !1,
            u = {
              state: l,
              setOptions: function (n) {
                var a = "function" == typeof n ? n(l.options) : n;
                (p(),
                  (l.options = Object.assign({}, o, l.options, a)),
                  (l.scrollParents = {
                    reference: r(e)
                      ? x(e)
                      : e.contextElement
                        ? x(e.contextElement)
                        : [],
                    popper: x(t),
                  }));
                var s,
                  d,
                  f = (function (e) {
                    var t = $(e);
                    return R.reduce(function (e, n) {
                      return e.concat(
                        t.filter(function (e) {
                          return e.phase === n;
                        }),
                      );
                    }, []);
                  })(
                    ((s = [].concat(i, l.options.modifiers)),
                    (d = s.reduce(function (e, t) {
                      var n = e[t.name];
                      return (
                        (e[t.name] = n
                          ? Object.assign({}, n, t, {
                              options: Object.assign({}, n.options, t.options),
                              data: Object.assign({}, n.data, t.data),
                            })
                          : t),
                        e
                      );
                    }, {})),
                    Object.keys(d).map(function (e) {
                      return d[e];
                    })),
                  );
                return (
                  (l.orderedModifiers = f.filter(function (e) {
                    return e.enabled;
                  })),
                  l.orderedModifiers.forEach(function (e) {
                    var t = e.name,
                      n = e.options,
                      i = void 0 === n ? {} : n,
                      r = e.effect;
                    if ("function" == typeof r) {
                      var a = r({ state: l, name: t, instance: u, options: i }),
                        o = function () {};
                      c.push(a || o);
                    }
                  }),
                  u.update()
                );
              },
              forceUpdate: function () {
                if (!d) {
                  var e = l.elements,
                    t = e.reference,
                    n = e.popper;
                  if (V(t, n)) {
                    ((l.rects = {
                      reference: w(t, C(n), "fixed" === l.options.strategy),
                      popper: b(n),
                    }),
                      (l.reset = !1),
                      (l.placement = l.options.placement),
                      l.orderedModifiers.forEach(function (e) {
                        return (l.modifiersData[e.name] = Object.assign(
                          {},
                          e.data,
                        ));
                      }));
                    for (var i = 0; i < l.orderedModifiers.length; i++)
                      if (!0 !== l.reset) {
                        var r = l.orderedModifiers[i],
                          a = r.fn,
                          o = r.options,
                          s = void 0 === o ? {} : o,
                          c = r.name;
                        "function" == typeof a &&
                          (l =
                            a({ state: l, options: s, name: c, instance: u }) ||
                            l);
                      } else ((l.reset = !1), (i = -1));
                  }
                }
              },
              update:
                ((a = function () {
                  return new Promise(function (e) {
                    (u.forceUpdate(), e(l));
                  });
                }),
                function () {
                  return (
                    s ||
                      (s = new Promise(function (e) {
                        Promise.resolve().then(function () {
                          ((s = void 0), e(a()));
                        });
                      })),
                    s
                  );
                }),
              destroy: function () {
                (p(), (d = !0));
              },
            };
          if (!V(e, t)) return u;
          function p() {
            (c.forEach(function (e) {
              return e();
            }),
              (c = []));
          }
          return (
            u.setOptions(n).then(function (e) {
              !d && n.onFirstUpdate && n.onFirstUpdate(e);
            }),
            u
          );
        };
      }
      var Y = { passive: !0 };
      function W(e) {
        return e.split("-")[0];
      }
      function X(e) {
        return e.split("-")[1];
      }
      function U(e) {
        return ["top", "bottom"].indexOf(e) >= 0 ? "x" : "y";
      }
      function K(e) {
        var t,
          n = e.reference,
          i = e.element,
          r = e.placement,
          a = r ? W(r) : null,
          o = r ? X(r) : null,
          s = n.x + n.width / 2 - i.width / 2,
          l = n.y + n.height / 2 - i.height / 2;
        switch (a) {
          case M:
            t = { x: s, y: n.y - i.height };
            break;
          case k:
            t = { x: s, y: n.y + n.height };
            break;
          case _:
            t = { x: n.x + n.width, y: l };
            break;
          case A:
            t = { x: n.x - i.width, y: l };
            break;
          default:
            t = { x: n.x, y: n.y };
        }
        var c = a ? U(a) : null;
        if (null != c) {
          var d = "y" === c ? "height" : "width";
          switch (o) {
            case I:
              t[c] = t[c] - (n[d] / 2 - i[d] / 2);
              break;
            case j:
              t[c] = t[c] + (n[d] / 2 - i[d] / 2);
          }
        }
        return t;
      }
      var J = { top: "auto", right: "auto", bottom: "auto", left: "auto" };
      function Q(e) {
        var t,
          n = e.popper,
          r = e.popperRect,
          a = e.placement,
          o = e.variation,
          s = e.offsets,
          l = e.position,
          d = e.gpuAcceleration,
          u = e.adaptive,
          p = e.roundOffsets,
          f = e.isFixed,
          h = s.x,
          v = void 0 === h ? 0 : h,
          y = s.y,
          w = void 0 === y ? 0 : y,
          b = "function" == typeof p ? p({ x: v, y: w }) : { x: v, y: w };
        ((v = b.x), (w = b.y));
        var E = s.hasOwnProperty("x"),
          S = s.hasOwnProperty("y"),
          x = A,
          T = M,
          L = window;
        if (u) {
          var P = C(n),
            O = "clientHeight",
            I = "clientWidth";
          if (
            (P === i(n) &&
              "static" !== g((P = m(n))).position &&
              "absolute" === l &&
              ((O = "scrollHeight"), (I = "scrollWidth")),
            a === M || ((a === A || a === _) && o === j))
          )
            ((T = k),
              (w -=
                (f && P === L && L.visualViewport
                  ? L.visualViewport.height
                  : P[O]) - r.height),
              (w *= d ? 1 : -1));
          if (a === A || ((a === M || a === k) && o === j))
            ((x = _),
              (v -=
                (f && P === L && L.visualViewport
                  ? L.visualViewport.width
                  : P[I]) - r.width),
              (v *= d ? 1 : -1));
        }
        var D,
          q = Object.assign({ position: l }, u && J),
          z =
            !0 === p
              ? (function (e, t) {
                  var n = e.x,
                    i = e.y,
                    r = t.devicePixelRatio || 1;
                  return { x: c(n * r) / r || 0, y: c(i * r) / r || 0 };
                })({ x: v, y: w }, i(n))
              : { x: v, y: w };
        return (
          (v = z.x),
          (w = z.y),
          d
            ? Object.assign(
                {},
                q,
                (((D = {})[T] = S ? "0" : ""),
                (D[x] = E ? "0" : ""),
                (D.transform =
                  (L.devicePixelRatio || 1) <= 1
                    ? "translate(" + v + "px, " + w + "px)"
                    : "translate3d(" + v + "px, " + w + "px, 0)"),
                D),
              )
            : Object.assign(
                {},
                q,
                (((t = {})[T] = S ? w + "px" : ""),
                (t[x] = E ? v + "px" : ""),
                (t.transform = ""),
                t),
              )
        );
      }
      const Z = {
        name: "applyStyles",
        enabled: !0,
        phase: "write",
        fn: function (e) {
          var t = e.state;
          Object.keys(t.elements).forEach(function (e) {
            var n = t.styles[e] || {},
              i = t.attributes[e] || {},
              r = t.elements[e];
            a(r) &&
              h(r) &&
              (Object.assign(r.style, n),
              Object.keys(i).forEach(function (e) {
                var t = i[e];
                !1 === t
                  ? r.removeAttribute(e)
                  : r.setAttribute(e, !0 === t ? "" : t);
              }));
          });
        },
        effect: function (e) {
          var t = e.state,
            n = {
              popper: {
                position: t.options.strategy,
                left: "0",
                top: "0",
                margin: "0",
              },
              arrow: { position: "absolute" },
              reference: {},
            };
          return (
            Object.assign(t.elements.popper.style, n.popper),
            (t.styles = n),
            t.elements.arrow && Object.assign(t.elements.arrow.style, n.arrow),
            function () {
              Object.keys(t.elements).forEach(function (e) {
                var i = t.elements[e],
                  r = t.attributes[e] || {},
                  o = Object.keys(
                    t.styles.hasOwnProperty(e) ? t.styles[e] : n[e],
                  ).reduce(function (e, t) {
                    return ((e[t] = ""), e);
                  }, {});
                a(i) &&
                  h(i) &&
                  (Object.assign(i.style, o),
                  Object.keys(r).forEach(function (e) {
                    i.removeAttribute(e);
                  }));
              });
            }
          );
        },
        requires: ["computeStyles"],
      };
      const ee = {
        name: "offset",
        enabled: !0,
        phase: "main",
        requires: ["popperOffsets"],
        fn: function (e) {
          var t = e.state,
            n = e.options,
            i = e.name,
            r = n.offset,
            a = void 0 === r ? [0, 0] : r,
            o = B.reduce(function (e, n) {
              return (
                (e[n] = (function (e, t, n) {
                  var i = W(e),
                    r = [A, M].indexOf(i) >= 0 ? -1 : 1,
                    a =
                      "function" == typeof n
                        ? n(Object.assign({}, t, { placement: e }))
                        : n,
                    o = a[0],
                    s = a[1];
                  return (
                    (o = o || 0),
                    (s = (s || 0) * r),
                    [A, _].indexOf(i) >= 0 ? { x: s, y: o } : { x: o, y: s }
                  );
                })(n, t.rects, a)),
                e
              );
            }, {}),
            s = o[t.placement],
            l = s.x,
            c = s.y;
          (null != t.modifiersData.popperOffsets &&
            ((t.modifiersData.popperOffsets.x += l),
            (t.modifiersData.popperOffsets.y += c)),
            (t.modifiersData[i] = o));
        },
      };
      var te = { left: "right", right: "left", bottom: "top", top: "bottom" };
      function ne(e) {
        return e.replace(/left|right|bottom|top/g, function (e) {
          return te[e];
        });
      }
      var ie = { start: "end", end: "start" };
      function re(e) {
        return e.replace(/start|end/g, function (e) {
          return ie[e];
        });
      }
      function ae(e, t) {
        var n = t.getRootNode && t.getRootNode();
        if (e.contains(t)) return !0;
        if (n && o(n)) {
          var i = t;
          do {
            if (i && e.isSameNode(i)) return !0;
            i = i.parentNode || i.host;
          } while (i);
        }
        return !1;
      }
      function oe(e) {
        return Object.assign({}, e, {
          left: e.x,
          top: e.y,
          right: e.x + e.width,
          bottom: e.y + e.height,
        });
      }
      function se(e, t, n) {
        return t === q
          ? oe(
              (function (e, t) {
                var n = i(e),
                  r = m(e),
                  a = n.visualViewport,
                  o = r.clientWidth,
                  s = r.clientHeight,
                  l = 0,
                  c = 0;
                if (a) {
                  ((o = a.width), (s = a.height));
                  var d = u();
                  (d || (!d && "fixed" === t)) &&
                    ((l = a.offsetLeft), (c = a.offsetTop));
                }
                return { width: o, height: s, x: l + v(e), y: c };
              })(e, n),
            )
          : r(t)
            ? (function (e, t) {
                var n = p(e, !1, "fixed" === t);
                return (
                  (n.top = n.top + e.clientTop),
                  (n.left = n.left + e.clientLeft),
                  (n.bottom = n.top + e.clientHeight),
                  (n.right = n.left + e.clientWidth),
                  (n.width = e.clientWidth),
                  (n.height = e.clientHeight),
                  (n.x = n.left),
                  (n.y = n.top),
                  n
                );
              })(t, n)
            : oe(
                (function (e) {
                  var t,
                    n = m(e),
                    i = f(e),
                    r = null == (t = e.ownerDocument) ? void 0 : t.body,
                    a = s(
                      n.scrollWidth,
                      n.clientWidth,
                      r ? r.scrollWidth : 0,
                      r ? r.clientWidth : 0,
                    ),
                    o = s(
                      n.scrollHeight,
                      n.clientHeight,
                      r ? r.scrollHeight : 0,
                      r ? r.clientHeight : 0,
                    ),
                    l = -i.scrollLeft + v(e),
                    c = -i.scrollTop;
                  return (
                    "rtl" === g(r || n).direction &&
                      (l += s(n.clientWidth, r ? r.clientWidth : 0) - a),
                    { width: a, height: o, x: l, y: c }
                  );
                })(m(e)),
              );
      }
      function le(e, t, n, i) {
        var o =
            "clippingParents" === t
              ? (function (e) {
                  var t = x(E(e)),
                    n =
                      ["absolute", "fixed"].indexOf(g(e).position) >= 0 && a(e)
                        ? C(e)
                        : e;
                  return r(n)
                    ? t.filter(function (e) {
                        return r(e) && ae(e, n) && "body" !== h(e);
                      })
                    : [];
                })(e)
              : [].concat(t),
          c = [].concat(o, [n]),
          d = c[0],
          u = c.reduce(
            function (t, n) {
              var r = se(e, n, i);
              return (
                (t.top = s(r.top, t.top)),
                (t.right = l(r.right, t.right)),
                (t.bottom = l(r.bottom, t.bottom)),
                (t.left = s(r.left, t.left)),
                t
              );
            },
            se(e, d, i),
          );
        return (
          (u.width = u.right - u.left),
          (u.height = u.bottom - u.top),
          (u.x = u.left),
          (u.y = u.top),
          u
        );
      }
      function ce(e) {
        return Object.assign({}, { top: 0, right: 0, bottom: 0, left: 0 }, e);
      }
      function de(e, t) {
        return t.reduce(function (t, n) {
          return ((t[n] = e), t);
        }, {});
      }
      function ue(e, t) {
        void 0 === t && (t = {});
        var n = t,
          i = n.placement,
          a = void 0 === i ? e.placement : i,
          o = n.strategy,
          s = void 0 === o ? e.strategy : o,
          l = n.boundary,
          c = void 0 === l ? D : l,
          d = n.rootBoundary,
          u = void 0 === d ? q : d,
          f = n.elementContext,
          h = void 0 === f ? z : f,
          v = n.altBoundary,
          g = void 0 !== v && v,
          y = n.padding,
          w = void 0 === y ? 0 : y,
          b = ce("number" != typeof w ? w : de(w, O)),
          E = h === z ? N : z,
          S = e.rects.popper,
          x = e.elements[g ? E : h],
          T = le(r(x) ? x : x.contextElement || m(e.elements.popper), c, u, s),
          L = p(e.elements.reference),
          C = K({
            reference: L,
            element: S,
            strategy: "absolute",
            placement: a,
          }),
          A = oe(Object.assign({}, S, C)),
          P = h === z ? A : L,
          I = {
            top: T.top - P.top + b.top,
            bottom: P.bottom - T.bottom + b.bottom,
            left: T.left - P.left + b.left,
            right: P.right - T.right + b.right,
          },
          j = e.modifiersData.offset;
        if (h === z && j) {
          var F = j[a];
          Object.keys(I).forEach(function (e) {
            var t = [_, k].indexOf(e) >= 0 ? 1 : -1,
              n = [M, k].indexOf(e) >= 0 ? "y" : "x";
            I[e] += F[n] * t;
          });
        }
        return I;
      }
      function pe(e, t, n) {
        return s(e, l(t, n));
      }
      const fe = {
        name: "preventOverflow",
        enabled: !0,
        phase: "main",
        fn: function (e) {
          var t = e.state,
            n = e.options,
            i = e.name,
            r = n.mainAxis,
            a = void 0 === r || r,
            o = n.altAxis,
            c = void 0 !== o && o,
            d = n.boundary,
            u = n.rootBoundary,
            p = n.altBoundary,
            f = n.padding,
            h = n.tether,
            m = void 0 === h || h,
            v = n.tetherOffset,
            g = void 0 === v ? 0 : v,
            y = ue(t, {
              boundary: d,
              rootBoundary: u,
              padding: f,
              altBoundary: p,
            }),
            w = W(t.placement),
            E = X(t.placement),
            S = !E,
            x = U(w),
            T = "x" === x ? "y" : "x",
            L = t.modifiersData.popperOffsets,
            P = t.rects.reference,
            O = t.rects.popper,
            j =
              "function" == typeof g
                ? g(Object.assign({}, t.rects, { placement: t.placement }))
                : g,
            D =
              "number" == typeof j
                ? { mainAxis: j, altAxis: j }
                : Object.assign({ mainAxis: 0, altAxis: 0 }, j),
            q = t.modifiersData.offset
              ? t.modifiersData.offset[t.placement]
              : null,
            z = { x: 0, y: 0 };
          if (L) {
            if (a) {
              var N,
                F = "y" === x ? M : A,
                B = "y" === x ? k : _,
                R = "y" === x ? "height" : "width",
                $ = L[x],
                H = $ + y[F],
                V = $ - y[B],
                G = m ? -O[R] / 2 : 0,
                Y = E === I ? P[R] : O[R],
                K = E === I ? -O[R] : -P[R],
                J = t.elements.arrow,
                Q = m && J ? b(J) : { width: 0, height: 0 },
                Z = t.modifiersData["arrow#persistent"]
                  ? t.modifiersData["arrow#persistent"].padding
                  : { top: 0, right: 0, bottom: 0, left: 0 },
                ee = Z[F],
                te = Z[B],
                ne = pe(0, P[R], Q[R]),
                ie = S
                  ? P[R] / 2 - G - ne - ee - D.mainAxis
                  : Y - ne - ee - D.mainAxis,
                re = S
                  ? -P[R] / 2 + G + ne + te + D.mainAxis
                  : K + ne + te + D.mainAxis,
                ae = t.elements.arrow && C(t.elements.arrow),
                oe = ae
                  ? "y" === x
                    ? ae.clientTop || 0
                    : ae.clientLeft || 0
                  : 0,
                se = null != (N = null == q ? void 0 : q[x]) ? N : 0,
                le = $ + re - se,
                ce = pe(m ? l(H, $ + ie - se - oe) : H, $, m ? s(V, le) : V);
              ((L[x] = ce), (z[x] = ce - $));
            }
            if (c) {
              var de,
                fe = "x" === x ? M : A,
                he = "x" === x ? k : _,
                me = L[T],
                ve = "y" === T ? "height" : "width",
                ge = me + y[fe],
                ye = me - y[he],
                we = -1 !== [M, A].indexOf(w),
                be = null != (de = null == q ? void 0 : q[T]) ? de : 0,
                Ee = we ? ge : me - P[ve] - O[ve] - be + D.altAxis,
                Se = we ? me + P[ve] + O[ve] - be - D.altAxis : ye,
                xe =
                  m && we
                    ? (function (e, t, n) {
                        var i = pe(e, t, n);
                        return i > n ? n : i;
                      })(Ee, me, Se)
                    : pe(m ? Ee : ge, me, m ? Se : ye);
              ((L[T] = xe), (z[T] = xe - me));
            }
            t.modifiersData[i] = z;
          }
        },
        requiresIfExists: ["offset"],
      };
      const he = {
        name: "arrow",
        enabled: !0,
        phase: "main",
        fn: function (e) {
          var t,
            n = e.state,
            i = e.name,
            r = e.options,
            a = n.elements.arrow,
            o = n.modifiersData.popperOffsets,
            s = W(n.placement),
            l = U(s),
            c = [A, _].indexOf(s) >= 0 ? "height" : "width";
          if (a && o) {
            var d = (function (e, t) {
                return ce(
                  "number" !=
                    typeof (e =
                      "function" == typeof e
                        ? e(
                            Object.assign({}, t.rects, {
                              placement: t.placement,
                            }),
                          )
                        : e)
                    ? e
                    : de(e, O),
                );
              })(r.padding, n),
              u = b(a),
              p = "y" === l ? M : A,
              f = "y" === l ? k : _,
              h =
                n.rects.reference[c] +
                n.rects.reference[l] -
                o[l] -
                n.rects.popper[c],
              m = o[l] - n.rects.reference[l],
              v = C(a),
              g = v
                ? "y" === l
                  ? v.clientHeight || 0
                  : v.clientWidth || 0
                : 0,
              y = h / 2 - m / 2,
              w = d[p],
              E = g - u[c] - d[f],
              S = g / 2 - u[c] / 2 + y,
              x = pe(w, S, E),
              T = l;
            n.modifiersData[i] =
              (((t = {})[T] = x), (t.centerOffset = x - S), t);
          }
        },
        effect: function (e) {
          var t = e.state,
            n = e.options.element,
            i = void 0 === n ? "[data-popper-arrow]" : n;
          null != i &&
            ("string" != typeof i ||
              (i = t.elements.popper.querySelector(i))) &&
            ae(t.elements.popper, i) &&
            (t.elements.arrow = i);
        },
        requires: ["popperOffsets"],
        requiresIfExists: ["preventOverflow"],
      };
      function me(e, t, n) {
        return (
          void 0 === n && (n = { x: 0, y: 0 }),
          {
            top: e.top - t.height - n.y,
            right: e.right - t.width + n.x,
            bottom: e.bottom - t.height + n.y,
            left: e.left - t.width - n.x,
          }
        );
      }
      function ve(e) {
        return [M, _, k, A].some(function (t) {
          return e[t] >= 0;
        });
      }
      var ge = G({
          defaultModifiers: [
            {
              name: "eventListeners",
              enabled: !0,
              phase: "write",
              fn: function () {},
              effect: function (e) {
                var t = e.state,
                  n = e.instance,
                  r = e.options,
                  a = r.scroll,
                  o = void 0 === a || a,
                  s = r.resize,
                  l = void 0 === s || s,
                  c = i(t.elements.popper),
                  d = [].concat(
                    t.scrollParents.reference,
                    t.scrollParents.popper,
                  );
                return (
                  o &&
                    d.forEach(function (e) {
                      e.addEventListener("scroll", n.update, Y);
                    }),
                  l && c.addEventListener("resize", n.update, Y),
                  function () {
                    (o &&
                      d.forEach(function (e) {
                        e.removeEventListener("scroll", n.update, Y);
                      }),
                      l && c.removeEventListener("resize", n.update, Y));
                  }
                );
              },
              data: {},
            },
            {
              name: "popperOffsets",
              enabled: !0,
              phase: "read",
              fn: function (e) {
                var t = e.state,
                  n = e.name;
                t.modifiersData[n] = K({
                  reference: t.rects.reference,
                  element: t.rects.popper,
                  strategy: "absolute",
                  placement: t.placement,
                });
              },
              data: {},
            },
            {
              name: "computeStyles",
              enabled: !0,
              phase: "beforeWrite",
              fn: function (e) {
                var t = e.state,
                  n = e.options,
                  i = n.gpuAcceleration,
                  r = void 0 === i || i,
                  a = n.adaptive,
                  o = void 0 === a || a,
                  s = n.roundOffsets,
                  l = void 0 === s || s,
                  c = {
                    placement: W(t.placement),
                    variation: X(t.placement),
                    popper: t.elements.popper,
                    popperRect: t.rects.popper,
                    gpuAcceleration: r,
                    isFixed: "fixed" === t.options.strategy,
                  };
                (null != t.modifiersData.popperOffsets &&
                  (t.styles.popper = Object.assign(
                    {},
                    t.styles.popper,
                    Q(
                      Object.assign({}, c, {
                        offsets: t.modifiersData.popperOffsets,
                        position: t.options.strategy,
                        adaptive: o,
                        roundOffsets: l,
                      }),
                    ),
                  )),
                  null != t.modifiersData.arrow &&
                    (t.styles.arrow = Object.assign(
                      {},
                      t.styles.arrow,
                      Q(
                        Object.assign({}, c, {
                          offsets: t.modifiersData.arrow,
                          position: "absolute",
                          adaptive: !1,
                          roundOffsets: l,
                        }),
                      ),
                    )),
                  (t.attributes.popper = Object.assign(
                    {},
                    t.attributes.popper,
                    { "data-popper-placement": t.placement },
                  )));
              },
              data: {},
            },
            Z,
            ee,
            {
              name: "flip",
              enabled: !0,
              phase: "main",
              fn: function (e) {
                var t = e.state,
                  n = e.options,
                  i = e.name;
                if (!t.modifiersData[i]._skip) {
                  for (
                    var r = n.mainAxis,
                      a = void 0 === r || r,
                      o = n.altAxis,
                      s = void 0 === o || o,
                      l = n.fallbackPlacements,
                      c = n.padding,
                      d = n.boundary,
                      u = n.rootBoundary,
                      p = n.altBoundary,
                      f = n.flipVariations,
                      h = void 0 === f || f,
                      m = n.allowedAutoPlacements,
                      v = t.options.placement,
                      g = W(v),
                      y =
                        l ||
                        (g === v || !h
                          ? [ne(v)]
                          : (function (e) {
                              if (W(e) === P) return [];
                              var t = ne(e);
                              return [re(e), t, re(t)];
                            })(v)),
                      w = [v].concat(y).reduce(function (e, n) {
                        return e.concat(
                          W(n) === P
                            ? (function (e, t) {
                                void 0 === t && (t = {});
                                var n = t,
                                  i = n.placement,
                                  r = n.boundary,
                                  a = n.rootBoundary,
                                  o = n.padding,
                                  s = n.flipVariations,
                                  l = n.allowedAutoPlacements,
                                  c = void 0 === l ? B : l,
                                  d = X(i),
                                  u = d
                                    ? s
                                      ? F
                                      : F.filter(function (e) {
                                          return X(e) === d;
                                        })
                                    : O,
                                  p = u.filter(function (e) {
                                    return c.indexOf(e) >= 0;
                                  });
                                0 === p.length && (p = u);
                                var f = p.reduce(function (t, n) {
                                  return (
                                    (t[n] = ue(e, {
                                      placement: n,
                                      boundary: r,
                                      rootBoundary: a,
                                      padding: o,
                                    })[W(n)]),
                                    t
                                  );
                                }, {});
                                return Object.keys(f).sort(function (e, t) {
                                  return f[e] - f[t];
                                });
                              })(t, {
                                placement: n,
                                boundary: d,
                                rootBoundary: u,
                                padding: c,
                                flipVariations: h,
                                allowedAutoPlacements: m,
                              })
                            : n,
                        );
                      }, []),
                      b = t.rects.reference,
                      E = t.rects.popper,
                      S = new Map(),
                      x = !0,
                      T = w[0],
                      L = 0;
                    L < w.length;
                    L++
                  ) {
                    var C = w[L],
                      j = W(C),
                      D = X(C) === I,
                      q = [M, k].indexOf(j) >= 0,
                      z = q ? "width" : "height",
                      N = ue(t, {
                        placement: C,
                        boundary: d,
                        rootBoundary: u,
                        altBoundary: p,
                        padding: c,
                      }),
                      R = q ? (D ? _ : A) : D ? k : M;
                    b[z] > E[z] && (R = ne(R));
                    var $ = ne(R),
                      H = [];
                    if (
                      (a && H.push(N[j] <= 0),
                      s && H.push(N[R] <= 0, N[$] <= 0),
                      H.every(function (e) {
                        return e;
                      }))
                    ) {
                      ((T = C), (x = !1));
                      break;
                    }
                    S.set(C, H);
                  }
                  if (x)
                    for (
                      var V = function (e) {
                          var t = w.find(function (t) {
                            var n = S.get(t);
                            if (n)
                              return n.slice(0, e).every(function (e) {
                                return e;
                              });
                          });
                          if (t) return ((T = t), "break");
                        },
                        G = h ? 3 : 1;
                      G > 0;
                      G--
                    ) {
                      if ("break" === V(G)) break;
                    }
                  t.placement !== T &&
                    ((t.modifiersData[i]._skip = !0),
                    (t.placement = T),
                    (t.reset = !0));
                }
              },
              requiresIfExists: ["offset"],
              data: { _skip: !1 },
            },
            fe,
            he,
            {
              name: "hide",
              enabled: !0,
              phase: "main",
              requiresIfExists: ["preventOverflow"],
              fn: function (e) {
                var t = e.state,
                  n = e.name,
                  i = t.rects.reference,
                  r = t.rects.popper,
                  a = t.modifiersData.preventOverflow,
                  o = ue(t, { elementContext: "reference" }),
                  s = ue(t, { altBoundary: !0 }),
                  l = me(o, i),
                  c = me(s, r, a),
                  d = ve(l),
                  u = ve(c);
                ((t.modifiersData[n] = {
                  referenceClippingOffsets: l,
                  popperEscapeOffsets: c,
                  isReferenceHidden: d,
                  hasPopperEscaped: u,
                }),
                  (t.attributes.popper = Object.assign(
                    {},
                    t.attributes.popper,
                    {
                      "data-popper-reference-hidden": d,
                      "data-popper-escaped": u,
                    },
                  )));
              },
            },
          ],
        }),
        ye =
          '<svg width="16" height="6" xmlns="http://www.w3.org/2000/svg"><path d="M0 6s1.796-.013 4.67-3.615C5.851.9 6.93.006 8 0c1.07-.006 2.148.887 3.343 2.385C14.233 6.005 16 6 16 6H0z"></svg>',
        we = "tippy-content",
        be = "tippy-backdrop",
        Ee = "tippy-arrow",
        Se = "tippy-svg-arrow",
        xe = { passive: !0, capture: !0 },
        Te = function () {
          return document.body;
        };
      function Le(e, t, n) {
        if (Array.isArray(e)) {
          var i = e[t];
          return null == i ? (Array.isArray(n) ? n[t] : n) : i;
        }
        return e;
      }
      function Ce(e, t) {
        var n = {}.toString.call(e);
        return 0 === n.indexOf("[object") && n.indexOf(t + "]") > -1;
      }
      function Me(e, t) {
        return "function" == typeof e ? e.apply(void 0, t) : e;
      }
      function ke(e, t) {
        return 0 === t
          ? e
          : function (i) {
              (clearTimeout(n),
                (n = setTimeout(function () {
                  e(i);
                }, t)));
            };
        var n;
      }
      function _e(e, t) {
        var n = Object.assign({}, e);
        return (
          t.forEach(function (e) {
            delete n[e];
          }),
          n
        );
      }
      function Ae(e) {
        return [].concat(e);
      }
      function Pe(e, t) {
        -1 === e.indexOf(t) && e.push(t);
      }
      function Oe(e) {
        return e.split("-")[0];
      }
      function Ie(e) {
        return [].slice.call(e);
      }
      function je(e) {
        return Object.keys(e).reduce(function (t, n) {
          return (void 0 !== e[n] && (t[n] = e[n]), t);
        }, {});
      }
      function De() {
        return document.createElement("div");
      }
      function qe(e) {
        return ["Element", "Fragment"].some(function (t) {
          return Ce(e, t);
        });
      }
      function ze(e) {
        return Ce(e, "MouseEvent");
      }
      function Ne(e) {
        return !(!e || !e._tippy || e._tippy.reference !== e);
      }
      function Fe(e) {
        return qe(e)
          ? [e]
          : (function (e) {
                return Ce(e, "NodeList");
              })(e)
            ? Ie(e)
            : Array.isArray(e)
              ? e
              : Ie(document.querySelectorAll(e));
      }
      function Be(e, t) {
        e.forEach(function (e) {
          e && (e.style.transitionDuration = t + "ms");
        });
      }
      function Re(e, t) {
        e.forEach(function (e) {
          e && e.setAttribute("data-state", t);
        });
      }
      function $e(e) {
        var t,
          n = Ae(e)[0];
        return null != n && null != (t = n.ownerDocument) && t.body
          ? n.ownerDocument
          : document;
      }
      function He(e, t, n) {
        var i = t + "EventListener";
        ["transitionend", "webkitTransitionEnd"].forEach(function (t) {
          e[i](t, n);
        });
      }
      function Ve(e, t) {
        for (var n = t; n; ) {
          var i;
          if (e.contains(n)) return !0;
          n =
            null == n.getRootNode || null == (i = n.getRootNode())
              ? void 0
              : i.host;
        }
        return !1;
      }
      var Ge = { isTouch: !1 },
        Ye = 0;
      function We() {
        Ge.isTouch ||
          ((Ge.isTouch = !0),
          window.performance && document.addEventListener("mousemove", Xe));
      }
      function Xe() {
        var e = performance.now();
        (e - Ye < 20 &&
          ((Ge.isTouch = !1), document.removeEventListener("mousemove", Xe)),
          (Ye = e));
      }
      function Ue() {
        var e = document.activeElement;
        if (Ne(e)) {
          var t = e._tippy;
          e.blur && !t.state.isVisible && e.blur();
        }
      }
      var Ke =
        !!("undefined" != typeof window && "undefined" != typeof document) &&
        !!window.msCrypto;
      var Je = {
          animateFill: !1,
          followCursor: !1,
          inlinePositioning: !1,
          sticky: !1,
        },
        Qe = Object.assign(
          {
            appendTo: Te,
            aria: { content: "auto", expanded: "auto" },
            delay: 0,
            duration: [300, 250],
            getReferenceClientRect: null,
            hideOnClick: !0,
            ignoreAttributes: !1,
            interactive: !1,
            interactiveBorder: 2,
            interactiveDebounce: 0,
            moveTransition: "",
            offset: [0, 10],
            onAfterUpdate: function () {},
            onBeforeUpdate: function () {},
            onCreate: function () {},
            onDestroy: function () {},
            onHidden: function () {},
            onHide: function () {},
            onMount: function () {},
            onShow: function () {},
            onShown: function () {},
            onTrigger: function () {},
            onUntrigger: function () {},
            onClickOutside: function () {},
            placement: "top",
            plugins: [],
            popperOptions: {},
            render: null,
            showOnCreate: !1,
            touch: !0,
            trigger: "mouseenter focus",
            triggerTarget: null,
          },
          Je,
          {
            allowHTML: !1,
            animation: "fade",
            arrow: !0,
            content: "",
            inertia: !1,
            maxWidth: 350,
            role: "tooltip",
            theme: "",
            zIndex: 9999,
          },
        ),
        Ze = Object.keys(Qe);
      function et(e) {
        var t = (e.plugins || []).reduce(function (t, n) {
          var i,
            r = n.name,
            a = n.defaultValue;
          r && (t[r] = void 0 !== e[r] ? e[r] : null != (i = Qe[r]) ? i : a);
          return t;
        }, {});
        return Object.assign({}, e, t);
      }
      function tt(e, t) {
        var n = Object.assign(
          {},
          t,
          { content: Me(t.content, [e]) },
          t.ignoreAttributes
            ? {}
            : (function (e, t) {
                return (
                  t
                    ? Object.keys(et(Object.assign({}, Qe, { plugins: t })))
                    : Ze
                ).reduce(function (t, n) {
                  var i = (e.getAttribute("data-tippy-" + n) || "").trim();
                  if (!i) return t;
                  if ("content" === n) t[n] = i;
                  else
                    try {
                      t[n] = JSON.parse(i);
                    } catch (e) {
                      t[n] = i;
                    }
                  return t;
                }, {});
              })(e, t.plugins),
        );
        return (
          (n.aria = Object.assign({}, Qe.aria, n.aria)),
          (n.aria = {
            expanded:
              "auto" === n.aria.expanded ? t.interactive : n.aria.expanded,
            content:
              "auto" === n.aria.content
                ? t.interactive
                  ? null
                  : "describedby"
                : n.aria.content,
          }),
          n
        );
      }
      var nt = function () {
        return "innerHTML";
      };
      function it(e, t) {
        e[nt()] = t;
      }
      function rt(e) {
        var t = De();
        return (
          !0 === e
            ? (t.className = Ee)
            : ((t.className = Se), qe(e) ? t.appendChild(e) : it(t, e)),
          t
        );
      }
      function at(e, t) {
        qe(t.content)
          ? (it(e, ""), e.appendChild(t.content))
          : "function" != typeof t.content &&
            (t.allowHTML ? it(e, t.content) : (e.textContent = t.content));
      }
      function ot(e) {
        var t = e.firstElementChild,
          n = Ie(t.children);
        return {
          box: t,
          content: n.find(function (e) {
            return e.classList.contains(we);
          }),
          arrow: n.find(function (e) {
            return e.classList.contains(Ee) || e.classList.contains(Se);
          }),
          backdrop: n.find(function (e) {
            return e.classList.contains(be);
          }),
        };
      }
      function st(e) {
        var t = De(),
          n = De();
        ((n.className = "tippy-box"),
          n.setAttribute("data-state", "hidden"),
          n.setAttribute("tabindex", "-1"));
        var i = De();
        function r(n, i) {
          var r = ot(t),
            a = r.box,
            o = r.content,
            s = r.arrow;
          (i.theme
            ? a.setAttribute("data-theme", i.theme)
            : a.removeAttribute("data-theme"),
            "string" == typeof i.animation
              ? a.setAttribute("data-animation", i.animation)
              : a.removeAttribute("data-animation"),
            i.inertia
              ? a.setAttribute("data-inertia", "")
              : a.removeAttribute("data-inertia"),
            (a.style.maxWidth =
              "number" == typeof i.maxWidth ? i.maxWidth + "px" : i.maxWidth),
            i.role ? a.setAttribute("role", i.role) : a.removeAttribute("role"),
            (n.content === i.content && n.allowHTML === i.allowHTML) ||
              at(o, e.props),
            i.arrow
              ? s
                ? n.arrow !== i.arrow &&
                  (a.removeChild(s), a.appendChild(rt(i.arrow)))
                : a.appendChild(rt(i.arrow))
              : s && a.removeChild(s));
        }
        return (
          (i.className = we),
          i.setAttribute("data-state", "hidden"),
          at(i, e.props),
          t.appendChild(n),
          n.appendChild(i),
          r(e.props, e.props),
          { popper: t, onUpdate: r }
        );
      }
      st.$$tippy = !0;
      var lt = 1,
        ct = [],
        dt = [];
      function ut(e, t) {
        var n,
          i,
          r,
          a,
          o,
          s,
          l,
          c,
          d = tt(e, Object.assign({}, Qe, et(je(t)))),
          u = !1,
          p = !1,
          f = !1,
          h = !1,
          m = [],
          v = ke(W, d.interactiveDebounce),
          g = lt++,
          y = (c = d.plugins).filter(function (e, t) {
            return c.indexOf(e) === t;
          }),
          w = {
            id: g,
            reference: e,
            popper: De(),
            popperInstance: null,
            props: d,
            state: {
              isEnabled: !0,
              isVisible: !1,
              isDestroyed: !1,
              isMounted: !1,
              isShown: !1,
            },
            plugins: y,
            clearDelayTimeouts: function () {
              (clearTimeout(n), clearTimeout(i), cancelAnimationFrame(r));
            },
            setProps: function (t) {
              0;
              if (w.state.isDestroyed) return;
              (I("onBeforeUpdate", [w, t]), G());
              var n = w.props,
                i = tt(
                  e,
                  Object.assign({}, n, je(t), { ignoreAttributes: !0 }),
                );
              ((w.props = i),
                V(),
                n.interactiveDebounce !== i.interactiveDebounce &&
                  (q(), (v = ke(W, i.interactiveDebounce))));
              n.triggerTarget && !i.triggerTarget
                ? Ae(n.triggerTarget).forEach(function (e) {
                    e.removeAttribute("aria-expanded");
                  })
                : i.triggerTarget && e.removeAttribute("aria-expanded");
              (D(), O(), S && S(n, i));
              w.popperInstance &&
                (J(),
                Z().forEach(function (e) {
                  requestAnimationFrame(e._tippy.popperInstance.forceUpdate);
                }));
              I("onAfterUpdate", [w, t]);
            },
            setContent: function (e) {
              w.setProps({ content: e });
            },
            show: function () {
              0;
              var e = w.state.isVisible,
                t = w.state.isDestroyed,
                n = !w.state.isEnabled,
                i = Ge.isTouch && !w.props.touch,
                r = Le(w.props.duration, 0, Qe.duration);
              if (e || t || n || i) return;
              if (k().hasAttribute("disabled")) return;
              if ((I("onShow", [w], !1), !1 === w.props.onShow(w))) return;
              ((w.state.isVisible = !0),
                M() && (E.style.visibility = "visible"));
              (O(), B(), w.state.isMounted || (E.style.transition = "none"));
              if (M()) {
                var a = A();
                Be([a.box, a.content], 0);
              }
              ((s = function () {
                var e;
                if (w.state.isVisible && !h) {
                  if (
                    ((h = !0),
                    E.offsetHeight,
                    (E.style.transition = w.props.moveTransition),
                    M() && w.props.animation)
                  ) {
                    var t = A(),
                      n = t.box,
                      i = t.content;
                    (Be([n, i], r), Re([n, i], "visible"));
                  }
                  (j(),
                    D(),
                    Pe(dt, w),
                    null == (e = w.popperInstance) || e.forceUpdate(),
                    I("onMount", [w]),
                    w.props.animation &&
                      M() &&
                      (function (e, t) {
                        $(e, t);
                      })(r, function () {
                        ((w.state.isShown = !0), I("onShown", [w]));
                      }));
                }
              }),
                (function () {
                  var e,
                    t = w.props.appendTo,
                    n = k();
                  e =
                    (w.props.interactive && t === Te) || "parent" === t
                      ? n.parentNode
                      : Me(t, [n]);
                  e.contains(E) || e.appendChild(E);
                  ((w.state.isMounted = !0), J(), !1);
                })());
            },
            hide: function () {
              0;
              var e = !w.state.isVisible,
                t = w.state.isDestroyed,
                n = !w.state.isEnabled,
                i = Le(w.props.duration, 1, Qe.duration);
              if (e || t || n) return;
              if ((I("onHide", [w], !1), !1 === w.props.onHide(w))) return;
              ((w.state.isVisible = !1),
                (w.state.isShown = !1),
                (h = !1),
                (u = !1),
                M() && (E.style.visibility = "hidden"));
              if ((q(), R(), O(!0), M())) {
                var r = A(),
                  a = r.box,
                  o = r.content;
                w.props.animation && (Be([a, o], i), Re([a, o], "hidden"));
              }
              (j(),
                D(),
                w.props.animation
                  ? M() &&
                    (function (e, t) {
                      $(e, function () {
                        !w.state.isVisible &&
                          E.parentNode &&
                          E.parentNode.contains(E) &&
                          t();
                      });
                    })(i, w.unmount)
                  : w.unmount());
            },
            hideWithInteractivity: function (e) {
              0;
              (_().addEventListener("mousemove", v), Pe(ct, v), v(e));
            },
            enable: function () {
              w.state.isEnabled = !0;
            },
            disable: function () {
              (w.hide(), (w.state.isEnabled = !1));
            },
            unmount: function () {
              0;
              w.state.isVisible && w.hide();
              if (!w.state.isMounted) return;
              (Q(),
                Z().forEach(function (e) {
                  e._tippy.unmount();
                }),
                E.parentNode && E.parentNode.removeChild(E));
              ((dt = dt.filter(function (e) {
                return e !== w;
              })),
                (w.state.isMounted = !1),
                I("onHidden", [w]));
            },
            destroy: function () {
              0;
              if (w.state.isDestroyed) return;
              (w.clearDelayTimeouts(),
                w.unmount(),
                G(),
                delete e._tippy,
                (w.state.isDestroyed = !0),
                I("onDestroy", [w]));
            },
          };
        if (!d.render) return w;
        var b = d.render(w),
          E = b.popper,
          S = b.onUpdate;
        (E.setAttribute("data-tippy-root", ""),
          (E.id = "tippy-" + w.id),
          (w.popper = E),
          (e._tippy = w),
          (E._tippy = w));
        var x = y.map(function (e) {
            return e.fn(w);
          }),
          T = e.hasAttribute("aria-expanded");
        return (
          V(),
          D(),
          O(),
          I("onCreate", [w]),
          d.showOnCreate && ee(),
          E.addEventListener("mouseenter", function () {
            w.props.interactive && w.state.isVisible && w.clearDelayTimeouts();
          }),
          E.addEventListener("mouseleave", function () {
            w.props.interactive &&
              w.props.trigger.indexOf("mouseenter") >= 0 &&
              _().addEventListener("mousemove", v);
          }),
          w
        );
        function L() {
          var e = w.props.touch;
          return Array.isArray(e) ? e : [e, 0];
        }
        function C() {
          return "hold" === L()[0];
        }
        function M() {
          var e;
          return !(null == (e = w.props.render) || !e.$$tippy);
        }
        function k() {
          return l || e;
        }
        function _() {
          var e = k().parentNode;
          return e ? $e(e) : document;
        }
        function A() {
          return ot(E);
        }
        function P(e) {
          return (w.state.isMounted && !w.state.isVisible) ||
            Ge.isTouch ||
            (a && "focus" === a.type)
            ? 0
            : Le(w.props.delay, e ? 0 : 1, Qe.delay);
        }
        function O(e) {
          (void 0 === e && (e = !1),
            (E.style.pointerEvents = w.props.interactive && !e ? "" : "none"),
            (E.style.zIndex = "" + w.props.zIndex));
        }
        function I(e, t, n) {
          var i;
          (void 0 === n && (n = !0),
          x.forEach(function (n) {
            n[e] && n[e].apply(n, t);
          }),
          n) && (i = w.props)[e].apply(i, t);
        }
        function j() {
          var t = w.props.aria;
          if (t.content) {
            var n = "aria-" + t.content,
              i = E.id;
            Ae(w.props.triggerTarget || e).forEach(function (e) {
              var t = e.getAttribute(n);
              if (w.state.isVisible) e.setAttribute(n, t ? t + " " + i : i);
              else {
                var r = t && t.replace(i, "").trim();
                r ? e.setAttribute(n, r) : e.removeAttribute(n);
              }
            });
          }
        }
        function D() {
          !T &&
            w.props.aria.expanded &&
            Ae(w.props.triggerTarget || e).forEach(function (e) {
              w.props.interactive
                ? e.setAttribute(
                    "aria-expanded",
                    w.state.isVisible && e === k() ? "true" : "false",
                  )
                : e.removeAttribute("aria-expanded");
            });
        }
        function q() {
          (_().removeEventListener("mousemove", v),
            (ct = ct.filter(function (e) {
              return e !== v;
            })));
        }
        function z(t) {
          if (!Ge.isTouch || (!f && "mousedown" !== t.type)) {
            var n = (t.composedPath && t.composedPath()[0]) || t.target;
            if (!w.props.interactive || !Ve(E, n)) {
              if (
                Ae(w.props.triggerTarget || e).some(function (e) {
                  return Ve(e, n);
                })
              ) {
                if (Ge.isTouch) return;
                if (w.state.isVisible && w.props.trigger.indexOf("click") >= 0)
                  return;
              } else I("onClickOutside", [w, t]);
              !0 === w.props.hideOnClick &&
                (w.clearDelayTimeouts(),
                w.hide(),
                (p = !0),
                setTimeout(function () {
                  p = !1;
                }),
                w.state.isMounted || R());
            }
          }
        }
        function N() {
          f = !0;
        }
        function F() {
          f = !1;
        }
        function B() {
          var e = _();
          (e.addEventListener("mousedown", z, !0),
            e.addEventListener("touchend", z, xe),
            e.addEventListener("touchstart", F, xe),
            e.addEventListener("touchmove", N, xe));
        }
        function R() {
          var e = _();
          (e.removeEventListener("mousedown", z, !0),
            e.removeEventListener("touchend", z, xe),
            e.removeEventListener("touchstart", F, xe),
            e.removeEventListener("touchmove", N, xe));
        }
        function $(e, t) {
          var n = A().box;
          function i(e) {
            e.target === n && (He(n, "remove", i), t());
          }
          if (0 === e) return t();
          (He(n, "remove", o), He(n, "add", i), (o = i));
        }
        function H(t, n, i) {
          (void 0 === i && (i = !1),
            Ae(w.props.triggerTarget || e).forEach(function (e) {
              (e.addEventListener(t, n, i),
                m.push({ node: e, eventType: t, handler: n, options: i }));
            }));
        }
        function V() {
          var e;
          (C() &&
            (H("touchstart", Y, { passive: !0 }),
            H("touchend", X, { passive: !0 })),
            ((e = w.props.trigger), e.split(/\s+/).filter(Boolean)).forEach(
              function (e) {
                if ("manual" !== e)
                  switch ((H(e, Y), e)) {
                    case "mouseenter":
                      H("mouseleave", X);
                      break;
                    case "focus":
                      H(Ke ? "focusout" : "blur", U);
                      break;
                    case "focusin":
                      H("focusout", U);
                  }
              },
            ));
        }
        function G() {
          (m.forEach(function (e) {
            var t = e.node,
              n = e.eventType,
              i = e.handler,
              r = e.options;
            t.removeEventListener(n, i, r);
          }),
            (m = []));
        }
        function Y(e) {
          var t,
            n = !1;
          if (w.state.isEnabled && !K(e) && !p) {
            var i = "focus" === (null == (t = a) ? void 0 : t.type);
            ((a = e),
              (l = e.currentTarget),
              D(),
              !w.state.isVisible &&
                ze(e) &&
                ct.forEach(function (t) {
                  return t(e);
                }),
              "click" === e.type &&
              (w.props.trigger.indexOf("mouseenter") < 0 || u) &&
              !1 !== w.props.hideOnClick &&
              w.state.isVisible
                ? (n = !0)
                : ee(e),
              "click" === e.type && (u = !n),
              n && !i && te(e));
          }
        }
        function W(e) {
          var t = e.target,
            n = k().contains(t) || E.contains(t);
          if ("mousemove" !== e.type || !n) {
            var i = Z()
              .concat(E)
              .map(function (e) {
                var t,
                  n = null == (t = e._tippy.popperInstance) ? void 0 : t.state;
                return n
                  ? {
                      popperRect: e.getBoundingClientRect(),
                      popperState: n,
                      props: d,
                    }
                  : null;
              })
              .filter(Boolean);
            (function (e, t) {
              var n = t.clientX,
                i = t.clientY;
              return e.every(function (e) {
                var t = e.popperRect,
                  r = e.popperState,
                  a = e.props.interactiveBorder,
                  o = Oe(r.placement),
                  s = r.modifiersData.offset;
                if (!s) return !0;
                var l = "bottom" === o ? s.top.y : 0,
                  c = "top" === o ? s.bottom.y : 0,
                  d = "right" === o ? s.left.x : 0,
                  u = "left" === o ? s.right.x : 0,
                  p = t.top - i + l > a,
                  f = i - t.bottom - c > a,
                  h = t.left - n + d > a,
                  m = n - t.right - u > a;
                return p || f || h || m;
              });
            })(i, e) && (q(), te(e));
          }
        }
        function X(e) {
          K(e) ||
            (w.props.trigger.indexOf("click") >= 0 && u) ||
            (w.props.interactive ? w.hideWithInteractivity(e) : te(e));
        }
        function U(e) {
          (w.props.trigger.indexOf("focusin") < 0 && e.target !== k()) ||
            (w.props.interactive &&
              e.relatedTarget &&
              E.contains(e.relatedTarget)) ||
            te(e);
        }
        function K(e) {
          return !!Ge.isTouch && C() !== e.type.indexOf("touch") >= 0;
        }
        function J() {
          Q();
          var t = w.props,
            n = t.popperOptions,
            i = t.placement,
            r = t.offset,
            a = t.getReferenceClientRect,
            o = t.moveTransition,
            l = M() ? ot(E).arrow : null,
            c = a
              ? {
                  getBoundingClientRect: a,
                  contextElement: a.contextElement || k(),
                }
              : e,
            d = {
              name: "$$tippy",
              enabled: !0,
              phase: "beforeWrite",
              requires: ["computeStyles"],
              fn: function (e) {
                var t = e.state;
                if (M()) {
                  var n = A().box;
                  (["placement", "reference-hidden", "escaped"].forEach(
                    function (e) {
                      "placement" === e
                        ? n.setAttribute("data-placement", t.placement)
                        : t.attributes.popper["data-popper-" + e]
                          ? n.setAttribute("data-" + e, "")
                          : n.removeAttribute("data-" + e);
                    },
                  ),
                    (t.attributes.popper = {}));
                }
              },
            },
            u = [
              { name: "offset", options: { offset: r } },
              {
                name: "preventOverflow",
                options: { padding: { top: 2, bottom: 2, left: 5, right: 5 } },
              },
              { name: "flip", options: { padding: 5 } },
              { name: "computeStyles", options: { adaptive: !o } },
              d,
            ];
          (M() &&
            l &&
            u.push({ name: "arrow", options: { element: l, padding: 3 } }),
            u.push.apply(u, (null == n ? void 0 : n.modifiers) || []),
            (w.popperInstance = ge(
              c,
              E,
              Object.assign({}, n, {
                placement: i,
                onFirstUpdate: s,
                modifiers: u,
              }),
            )));
        }
        function Q() {
          w.popperInstance &&
            (w.popperInstance.destroy(), (w.popperInstance = null));
        }
        function Z() {
          return Ie(E.querySelectorAll("[data-tippy-root]"));
        }
        function ee(e) {
          (w.clearDelayTimeouts(), e && I("onTrigger", [w, e]), B());
          var t = P(!0),
            i = L(),
            r = i[0],
            a = i[1];
          (Ge.isTouch && "hold" === r && a && (t = a),
            t
              ? (n = setTimeout(function () {
                  w.show();
                }, t))
              : w.show());
        }
        function te(e) {
          if (
            (w.clearDelayTimeouts(),
            I("onUntrigger", [w, e]),
            w.state.isVisible)
          ) {
            if (
              !(
                w.props.trigger.indexOf("mouseenter") >= 0 &&
                w.props.trigger.indexOf("click") >= 0 &&
                ["mouseleave", "mousemove"].indexOf(e.type) >= 0 &&
                u
              )
            ) {
              var t = P(!1);
              t
                ? (i = setTimeout(function () {
                    w.state.isVisible && w.hide();
                  }, t))
                : (r = requestAnimationFrame(function () {
                    w.hide();
                  }));
            }
          } else R();
        }
      }
      function pt(e, t) {
        void 0 === t && (t = {});
        var n = Qe.plugins.concat(t.plugins || []);
        (document.addEventListener("touchstart", We, xe),
          window.addEventListener("blur", Ue));
        var i = Object.assign({}, t, { plugins: n }),
          r = Fe(e).reduce(function (e, t) {
            var n = t && ut(t, i);
            return (n && e.push(n), e);
          }, []);
        return qe(e) ? r[0] : r;
      }
      ((pt.defaultProps = Qe),
        (pt.setDefaultProps = function (e) {
          Object.keys(e).forEach(function (t) {
            Qe[t] = e[t];
          });
        }),
        (pt.currentInput = Ge));
      var ft = function (e) {
          var t = void 0 === e ? {} : e,
            n = t.exclude,
            i = t.duration;
          dt.forEach(function (e) {
            var t = !1;
            if (
              (n && (t = Ne(n) ? e.reference === n : e.popper === n.popper), !t)
            ) {
              var r = e.props.duration;
              (e.setProps({ duration: i }),
                e.hide(),
                e.state.isDestroyed || e.setProps({ duration: r }));
            }
          });
        },
        ht = Object.assign({}, Z, {
          effect: function (e) {
            var t = e.state,
              n = {
                popper: {
                  position: t.options.strategy,
                  left: "0",
                  top: "0",
                  margin: "0",
                },
                arrow: { position: "absolute" },
                reference: {},
              };
            (Object.assign(t.elements.popper.style, n.popper),
              (t.styles = n),
              t.elements.arrow &&
                Object.assign(t.elements.arrow.style, n.arrow));
          },
        }),
        mt = function (e, t) {
          var n;
          void 0 === t && (t = {});
          var i,
            r = e,
            a = [],
            o = [],
            s = t.overrides,
            l = [],
            c = !1;
          function d() {
            o = r
              .map(function (e) {
                return Ae(e.props.triggerTarget || e.reference);
              })
              .reduce(function (e, t) {
                return e.concat(t);
              }, []);
          }
          function u() {
            a = r.map(function (e) {
              return e.reference;
            });
          }
          function p(e) {
            r.forEach(function (t) {
              e ? t.enable() : t.disable();
            });
          }
          function f(e) {
            return r.map(function (t) {
              var n = t.setProps;
              return (
                (t.setProps = function (r) {
                  (n(r), t.reference === i && e.setProps(r));
                }),
                function () {
                  t.setProps = n;
                }
              );
            });
          }
          function h(e, t) {
            var n = o.indexOf(t);
            if (t !== i) {
              i = t;
              var l = (s || []).concat("content").reduce(function (e, t) {
                return ((e[t] = r[n].props[t]), e);
              }, {});
              e.setProps(
                Object.assign({}, l, {
                  getReferenceClientRect:
                    "function" == typeof l.getReferenceClientRect
                      ? l.getReferenceClientRect
                      : function () {
                          var e;
                          return null == (e = a[n])
                            ? void 0
                            : e.getBoundingClientRect();
                        },
                }),
              );
            }
          }
          (p(!1), u(), d());
          var m = {
              fn: function () {
                return {
                  onDestroy: function () {
                    p(!0);
                  },
                  onHidden: function () {
                    i = null;
                  },
                  onClickOutside: function (e) {
                    e.props.showOnCreate && !c && ((c = !0), (i = null));
                  },
                  onShow: function (e) {
                    e.props.showOnCreate && !c && ((c = !0), h(e, a[0]));
                  },
                  onTrigger: function (e, t) {
                    h(e, t.currentTarget);
                  },
                };
              },
            },
            v = pt(
              De(),
              Object.assign({}, _e(t, ["overrides"]), {
                plugins: [m].concat(t.plugins || []),
                triggerTarget: o,
                popperOptions: Object.assign({}, t.popperOptions, {
                  modifiers: [].concat(
                    (null == (n = t.popperOptions) ? void 0 : n.modifiers) ||
                      [],
                    [ht],
                  ),
                }),
              }),
            ),
            g = v.show;
          ((v.show = function (e) {
            if ((g(), !i && null == e)) return h(v, a[0]);
            if (!i || null != e) {
              if ("number" == typeof e) return a[e] && h(v, a[e]);
              if (r.indexOf(e) >= 0) {
                var t = e.reference;
                return h(v, t);
              }
              return a.indexOf(e) >= 0 ? h(v, e) : void 0;
            }
          }),
            (v.showNext = function () {
              var e = a[0];
              if (!i) return v.show(0);
              var t = a.indexOf(i);
              v.show(a[t + 1] || e);
            }),
            (v.showPrevious = function () {
              var e = a[a.length - 1];
              if (!i) return v.show(e);
              var t = a.indexOf(i),
                n = a[t - 1] || e;
              v.show(n);
            }));
          var y = v.setProps;
          return (
            (v.setProps = function (e) {
              ((s = e.overrides || s), y(e));
            }),
            (v.setInstances = function (e) {
              (p(!0),
                l.forEach(function (e) {
                  return e();
                }),
                (r = e),
                p(!1),
                u(),
                d(),
                (l = f(v)),
                v.setProps({ triggerTarget: o }));
            }),
            (l = f(v)),
            v
          );
        },
        vt = { mouseover: "mouseenter", focusin: "focus", click: "click" };
      function gt(e, t) {
        var n = [],
          i = [],
          r = !1,
          a = t.target,
          o = _e(t, ["target"]),
          s = Object.assign({}, o, { trigger: "manual", touch: !1 }),
          l = Object.assign({ touch: Qe.touch }, o, { showOnCreate: !0 }),
          c = pt(e, s);
        function d(e) {
          if (e.target && !r) {
            var n = e.target.closest(a);
            if (n) {
              var o =
                n.getAttribute("data-tippy-trigger") || t.trigger || Qe.trigger;
              if (
                !n._tippy &&
                !(
                  ("touchstart" === e.type && "boolean" == typeof l.touch) ||
                  ("touchstart" !== e.type && o.indexOf(vt[e.type]) < 0)
                )
              ) {
                var s = pt(n, l);
                s && (i = i.concat(s));
              }
            }
          }
        }
        function u(e, t, i, r) {
          (void 0 === r && (r = !1),
            e.addEventListener(t, i, r),
            n.push({ node: e, eventType: t, handler: i, options: r }));
        }
        return (
          Ae(c).forEach(function (e) {
            var t = e.destroy,
              a = e.enable,
              o = e.disable;
            ((e.destroy = function (e) {
              (void 0 === e && (e = !0),
                e &&
                  i.forEach(function (e) {
                    e.destroy();
                  }),
                (i = []),
                n.forEach(function (e) {
                  var t = e.node,
                    n = e.eventType,
                    i = e.handler,
                    r = e.options;
                  t.removeEventListener(n, i, r);
                }),
                (n = []),
                t());
            }),
              (e.enable = function () {
                (a(),
                  i.forEach(function (e) {
                    return e.enable();
                  }),
                  (r = !1));
              }),
              (e.disable = function () {
                (o(),
                  i.forEach(function (e) {
                    return e.disable();
                  }),
                  (r = !0));
              }),
              (function (e) {
                var t = e.reference;
                (u(t, "touchstart", d, xe),
                  u(t, "mouseover", d),
                  u(t, "focusin", d),
                  u(t, "click", d));
              })(e));
          }),
          c
        );
      }
      var yt = {
        name: "animateFill",
        defaultValue: !1,
        fn: function (e) {
          var t;
          if (null == (t = e.props.render) || !t.$$tippy) return {};
          var n = ot(e.popper),
            i = n.box,
            r = n.content,
            a = e.props.animateFill
              ? (function () {
                  var e = De();
                  return ((e.className = be), Re([e], "hidden"), e);
                })()
              : null;
          return {
            onCreate: function () {
              a &&
                (i.insertBefore(a, i.firstElementChild),
                i.setAttribute("data-animatefill", ""),
                (i.style.overflow = "hidden"),
                e.setProps({ arrow: !1, animation: "shift-away" }));
            },
            onMount: function () {
              if (a) {
                var e = i.style.transitionDuration,
                  t = Number(e.replace("ms", ""));
                ((r.style.transitionDelay = Math.round(t / 10) + "ms"),
                  (a.style.transitionDuration = e),
                  Re([a], "visible"));
              }
            },
            onShow: function () {
              a && (a.style.transitionDuration = "0ms");
            },
            onHide: function () {
              a && Re([a], "hidden");
            },
          };
        },
      };
      var wt = { clientX: 0, clientY: 0 },
        bt = [];
      function Et(e) {
        var t = e.clientX,
          n = e.clientY;
        wt = { clientX: t, clientY: n };
      }
      var St = {
        name: "followCursor",
        defaultValue: !1,
        fn: function (e) {
          var t = e.reference,
            n = $e(e.props.triggerTarget || t),
            i = !1,
            r = !1,
            a = !0,
            o = e.props;
          function s() {
            return "initial" === e.props.followCursor && e.state.isVisible;
          }
          function l() {
            n.addEventListener("mousemove", u);
          }
          function c() {
            n.removeEventListener("mousemove", u);
          }
          function d() {
            ((i = !0), e.setProps({ getReferenceClientRect: null }), (i = !1));
          }
          function u(n) {
            var i = !n.target || t.contains(n.target),
              r = e.props.followCursor,
              a = n.clientX,
              o = n.clientY,
              s = t.getBoundingClientRect(),
              l = a - s.left,
              c = o - s.top;
            (!i && e.props.interactive) ||
              e.setProps({
                getReferenceClientRect: function () {
                  var e = t.getBoundingClientRect(),
                    n = a,
                    i = o;
                  "initial" === r && ((n = e.left + l), (i = e.top + c));
                  var s = "horizontal" === r ? e.top : i,
                    d = "vertical" === r ? e.right : n,
                    u = "horizontal" === r ? e.bottom : i,
                    p = "vertical" === r ? e.left : n;
                  return {
                    width: d - p,
                    height: u - s,
                    top: s,
                    right: d,
                    bottom: u,
                    left: p,
                  };
                },
              });
          }
          function p() {
            e.props.followCursor &&
              (bt.push({ instance: e, doc: n }),
              (function (e) {
                e.addEventListener("mousemove", Et);
              })(n));
          }
          function f() {
            0 ===
              (bt = bt.filter(function (t) {
                return t.instance !== e;
              })).filter(function (e) {
                return e.doc === n;
              }).length &&
              (function (e) {
                e.removeEventListener("mousemove", Et);
              })(n);
          }
          return {
            onCreate: p,
            onDestroy: f,
            onBeforeUpdate: function () {
              o = e.props;
            },
            onAfterUpdate: function (t, n) {
              var a = n.followCursor;
              i ||
                (void 0 !== a &&
                  o.followCursor !== a &&
                  (f(),
                  a
                    ? (p(), !e.state.isMounted || r || s() || l())
                    : (c(), d())));
            },
            onMount: function () {
              e.props.followCursor &&
                !r &&
                (a && (u(wt), (a = !1)), s() || l());
            },
            onTrigger: function (e, t) {
              (ze(t) && (wt = { clientX: t.clientX, clientY: t.clientY }),
                (r = "focus" === t.type));
            },
            onHidden: function () {
              e.props.followCursor && (d(), c(), (a = !0));
            },
          };
        },
      };
      var xt = {
        name: "inlinePositioning",
        defaultValue: !1,
        fn: function (e) {
          var t,
            n = e.reference;
          var i = -1,
            r = !1,
            a = [],
            o = {
              name: "tippyInlinePositioning",
              enabled: !0,
              phase: "afterWrite",
              fn: function (r) {
                var o = r.state;
                e.props.inlinePositioning &&
                  (-1 !== a.indexOf(o.placement) && (a = []),
                  t !== o.placement &&
                    -1 === a.indexOf(o.placement) &&
                    (a.push(o.placement),
                    e.setProps({
                      getReferenceClientRect: function () {
                        return (function (e) {
                          return (function (e, t, n, i) {
                            if (n.length < 2 || null === e) return t;
                            if (
                              2 === n.length &&
                              i >= 0 &&
                              n[0].left > n[1].right
                            )
                              return n[i] || t;
                            switch (e) {
                              case "top":
                              case "bottom":
                                var r = n[0],
                                  a = n[n.length - 1],
                                  o = "top" === e,
                                  s = r.top,
                                  l = a.bottom,
                                  c = o ? r.left : a.left,
                                  d = o ? r.right : a.right;
                                return {
                                  top: s,
                                  bottom: l,
                                  left: c,
                                  right: d,
                                  width: d - c,
                                  height: l - s,
                                };
                              case "left":
                              case "right":
                                var u = Math.min.apply(
                                    Math,
                                    n.map(function (e) {
                                      return e.left;
                                    }),
                                  ),
                                  p = Math.max.apply(
                                    Math,
                                    n.map(function (e) {
                                      return e.right;
                                    }),
                                  ),
                                  f = n.filter(function (t) {
                                    return "left" === e
                                      ? t.left === u
                                      : t.right === p;
                                  }),
                                  h = f[0].top,
                                  m = f[f.length - 1].bottom;
                                return {
                                  top: h,
                                  bottom: m,
                                  left: u,
                                  right: p,
                                  width: p - u,
                                  height: m - h,
                                };
                              default:
                                return t;
                            }
                          })(
                            Oe(e),
                            n.getBoundingClientRect(),
                            Ie(n.getClientRects()),
                            i,
                          );
                        })(o.placement);
                      },
                    })),
                  (t = o.placement));
              },
            };
          function s() {
            var t;
            r ||
              ((t = (function (e, t) {
                var n;
                return {
                  popperOptions: Object.assign({}, e.popperOptions, {
                    modifiers: [].concat(
                      (
                        (null == (n = e.popperOptions)
                          ? void 0
                          : n.modifiers) || []
                      ).filter(function (e) {
                        return e.name !== t.name;
                      }),
                      [t],
                    ),
                  }),
                };
              })(e.props, o)),
              (r = !0),
              e.setProps(t),
              (r = !1));
          }
          return {
            onCreate: s,
            onAfterUpdate: s,
            onTrigger: function (t, n) {
              if (ze(n)) {
                var r = Ie(e.reference.getClientRects()),
                  a = r.find(function (e) {
                    return (
                      e.left - 2 <= n.clientX &&
                      e.right + 2 >= n.clientX &&
                      e.top - 2 <= n.clientY &&
                      e.bottom + 2 >= n.clientY
                    );
                  }),
                  o = r.indexOf(a);
                i = o > -1 ? o : i;
              }
            },
            onHidden: function () {
              i = -1;
            },
          };
        },
      };
      var Tt = {
        name: "sticky",
        defaultValue: !1,
        fn: function (e) {
          var t = e.reference,
            n = e.popper;
          function i(t) {
            return !0 === e.props.sticky || e.props.sticky === t;
          }
          var r = null,
            a = null;
          function o() {
            var s = i("reference")
                ? (e.popperInstance
                    ? e.popperInstance.state.elements.reference
                    : t
                  ).getBoundingClientRect()
                : null,
              l = i("popper") ? n.getBoundingClientRect() : null;
            (((s && Lt(r, s)) || (l && Lt(a, l))) &&
              e.popperInstance &&
              e.popperInstance.update(),
              (r = s),
              (a = l),
              e.state.isMounted && requestAnimationFrame(o));
          }
          return {
            onMount: function () {
              e.props.sticky && o();
            },
          };
        },
      };
      function Lt(e, t) {
        return (
          !e ||
          !t ||
          e.top !== t.top ||
          e.right !== t.right ||
          e.bottom !== t.bottom ||
          e.left !== t.left
        );
      }
      pt.setDefaultProps({ render: st });
      const Ct = pt;
    },
    79492: function (e, t, n) {
      "use strict";
      var i =
        (this && this.__importDefault) ||
        function (e) {
          return e && e.__esModule ? e : { default: e };
        };
      Object.defineProperty(t, "__esModule", { value: !0 });
      var r,
        a = i(n(14847));
      (r = document.querySelector(".c-logotypesSwiper")) &&
        (0, a.default)({
          container: r,
          options: {
            effect: "fade",
            loop: !0,
            speed: 1e3,
            allowTouchMove: !1,
            autoplay: { delay: 3e3 },
          },
        });
    },
    80617: (e, t, n) => {
      "use strict";
      Object.defineProperty(t, "__esModule", { value: !0 });
      var i = n(40549);
      !(function () {
        var e = document.querySelector(".js-clientsFilters"),
          t = document.querySelector(".js-clientsList");
        if (e && t) {
          var n = e.querySelectorAll(".c-btn"),
            r = t.querySelectorAll(".js-client"),
            a = new URL(window.location.href).searchParams,
            o = function () {
              var e = t.dataset.cta_title,
                n = t.dataset.cta_text,
                i = t.dataset.cta_btnlabel,
                r =
                  '\n            <div class="col-12 col-lg-4 col-xl-3 js-client -cta -active">\n                <div class="c-cardClient -cta">\n                    <h3 class="t-title -f36 -mb40 -mb32md">'
                    .concat(
                      e,
                      '</h3>\n                    <div class="c-cardClient_desc -mb24">\n                        <p class="t-text -f16_26">',
                    )
                    .concat(
                      n,
                      '</p>\n                    </div>\n                    <button class="c-link -f16 -mt54 js-modal2Trigger" data-modal="contactForms">\n                        <span class="c-link_label">',
                    )
                    .concat(
                      i,
                      '</span>\n                        <span class="c-icon -arrowRight -s12"></span>\n                    </button>\n                </div>\n            </div>\n        ',
                    );
              document
                .querySelectorAll(".js-client.-active")
                .forEach(function (e, t) {
                  t % 19 == 0 &&
                    0 != t &&
                    e.insertAdjacentHTML("beforebegin", r);
                });
            };
          o();
          var s = function (e) {
              var t = new URLSearchParams();
              (e && t.set("category", e),
                a.forEach(function (e, n) {
                  "category" !== n && t.set(n, e);
                }));
              var n = t.toString(),
                i = "".concat(window.location.pathname, "?").concat(n);
              window.history.replaceState("", "", i);
            },
            l = function (e) {
              (t.querySelectorAll(".js-client.-cta").forEach(function (e) {
                e.remove();
              }),
                r.forEach(function (n) {
                  (n.classList.remove("-animated"),
                    "all" === e
                      ? (n.classList.add("-active"), s(null))
                      : (n.classList.remove("-active"),
                        n.dataset.category === e &&
                          (n.classList.add("-active"), s(e))),
                    t.classList.remove("-animated", "-lazyDelay400"));
                }),
                o(),
                n.forEach(function (e) {
                  e.classList.remove("-active");
                }));
            };
          n.forEach(function (e) {
            e.addEventListener("click", function () {
              var t = e.dataset.target;
              e.classList.contains("-active") ||
                (t && (l(t), e.classList.add("-active"), (0, i.lazy)()));
            });
          });
          var c = new URLSearchParams(window.location.search);
          if (c.get("category")) {
            var d = c.get("category");
            if (d) {
              l(d);
              var u = e.querySelector('[data-target="'.concat(d, ']"'));
              null == u || u.classList.add("-active");
            }
          }
        }
      })();
    },
    81858: (e, t, n) => {
      "use strict";
      Object.defineProperty(t, "__esModule", { value: !0 });
      var i = n(14274),
        r = Math.pow,
        a = "",
        o = 0,
        s = function (e) {
          var t,
            n,
            i,
            c = e.targetPosition,
            d = e.initialPosition,
            u = e.duration,
            p = window.requestAnimationFrame,
            f = window.cancelAnimationFrame,
            h = document.documentElement.style.scrollBehavior,
            m = c,
            v = document.documentElement.scrollHeight,
            g = v - document.documentElement.clientHeight,
            y = d - (c = c > g ? g : c),
            w = function (e) {
              (t ||
                ((t = e),
                (document.documentElement.style.scrollBehavior = "auto")),
                document.documentElement.scrollHeight > v &&
                  ((v = document.documentElement.scrollHeight),
                  (g = v - document.documentElement.clientHeight),
                  (y = d - (c = m > g ? g : m))));
              var b = e - t,
                E = 1 - r(1 - b / u, 3);
              if (
                ((n = d - y * Math.min(E, 1)),
                window.scrollTo(0, n),
                d !== g && window.scrollY === g)
              )
                return (
                  f(i),
                  (a = ""),
                  void (document.documentElement.style.scrollBehavior = h)
                );
              if (b > 0.75 * u && a) {
                var S = a ? document.getElementById(a) : null;
                if (S) {
                  var x =
                    l(S).top +
                    parseFloat(
                      getComputedStyle(S).getPropertyValue("padding-top"),
                    ) -
                    o;
                  if (c !== x)
                    return (
                      f(i),
                      void s({
                        targetPosition: x,
                        initialPosition: window.scrollY,
                        duration: b,
                      })
                    );
                }
              }
              b < u
                ? (i = p(w))
                : ((a = ""),
                  (document.documentElement.style.scrollBehavior = h));
            };
          0 !== y && (i = p(w));
        },
        l = function (e) {
          var t = e.getBoundingClientRect();
          return { left: t.left + window.scrollX, top: t.top + window.scrollY };
        },
        c = function (e) {
          var t = e.id,
            n = e.position,
            i = e.duration,
            r = void 0 === i ? 800 : i,
            c = e.margin;
          if (!((!t && void 0 === n) || (t && a === t))) {
            var d = 0;
            if (((o = void 0 === c ? 88 : c), t)) {
              var u = t ? document.getElementById(t) : null;
              if (!u) return;
              var p = l(u).top,
                f = parseFloat(
                  getComputedStyle(u).getPropertyValue("padding-top"),
                );
              ((a = t), (d = p + f - o));
            } else void 0 !== n && (d = n);
            s({
              targetPosition: d,
              initialPosition: window.scrollY,
              duration: r,
            });
          }
        };
      (document.querySelectorAll(".js-animatedScroll").forEach(function (e) {
        e.addEventListener("click", function (t) {
          t.preventDefault();
          var n = e.getAttribute("href"),
            r = document.querySelector(".l-header"),
            a = n ? n.replace("#", "") : "",
            o = document.querySelector("#".concat(a)),
            s = (o && o.dataset.offset) || "88",
            l = (o && o.dataset.offset_mobile) || "88",
            d = window.location;
          (history.pushState("", document.title, d.pathname + n),
            c({
              id: a,
              duration: 500,
              margin: (0, i.isTabletRes)()
                ? parseFloat(l) - 2
                : parseFloat(s) - 2,
            }),
            (null == o ? void 0 : o.hasAttribute("data-has")) &&
              (null == o || o.classList.add("-highlightAfterScroll"),
              setTimeout(function () {
                null == o || o.classList.remove("-highlightAfterScroll");
              }, 1500)),
            null == r || r.classList.add("-blocked"),
            null == r || r.classList.add("-hidden"),
            setTimeout(function () {
              null == r || r.classList.remove("-blocked");
            }, 500));
        });
      }),
        (t.default = c));
    },
    84765: (e, t, n) => {
      "use strict";
      Object.defineProperty(t, "__esModule", { value: !0 });
      var i = n(14274);
      !(function () {
        var e = document.querySelector(".l-main.-services");
        if (e) {
          var t,
            n = e.querySelectorAll(".js-servicesNav"),
            r = document.querySelector(".c-stepsSec"),
            a = null == r ? void 0 : r.querySelectorAll("section[id]"),
            o = document.documentElement;
          window.addEventListener("scroll", function () {
            t = (window.pageYOffset || o.scrollTop) - (o.clientTop || 0);
            var e,
              s = n[0];
            (r &&
              s &&
              (r.offsetTop <= o.scrollTop
                ? (s.classList.add("-sticky"),
                  s.setAttribute("style", "top: 0"),
                  o.scrollTop >
                    r.offsetTop + r.clientHeight - s.clientHeight - 128 &&
                    (s.setAttribute(
                      "style",
                      "top: ".concat(
                        r.clientHeight - s.clientHeight - 128,
                        "px",
                      ),
                    ),
                    s.classList.remove("-sticky")))
                : s.classList.remove("-sticky")),
              null == a ||
                a.forEach(function (n) {
                  (0, i.getOffset)(n).top < t + 300 &&
                    (e = n.getAttribute("id") || "");
                }),
              n.forEach(function (t) {
                var n;
                ((null == t ? void 0 : t.querySelectorAll("a[href]")).forEach(
                  function (e) {
                    e.classList.remove("-active");
                  },
                ),
                  null === (n = t.querySelector('[href="#'.concat(e, '"]'))) ||
                    void 0 === n ||
                    n.classList.add("-active"));
              }));
          });
          var s = document.createEvent("Event");
          (s.initEvent("scroll", !1, !0), window.dispatchEvent(s));
        }
      })();
    },
    85585: (e, t, n) => {
      "use strict";
      Object.defineProperty(t, "__esModule", { value: !0 });
      var i = n(14274);
      !(function () {
        var e = document.querySelector(".c-ctaSec");
        if (e) {
          var t = !0,
            n = e.querySelector(".c-ctaSec_container"),
            r = e.querySelector(".c-video"),
            a = null == r ? void 0 : r.querySelector("source");
          new IntersectionObserver(function (o) {
            o[0].isIntersecting
              ? (n &&
                  r &&
                  a &&
                  (r.classList.add("-intersecting"),
                  t &&
                    ((a.src = (null == a ? void 0 : a.dataset.src) || ""),
                    r.load(),
                    r.play()),
                  (0, i.isTabletRes)() ||
                    window.addEventListener("scroll", function () {
                      var t =
                        window.pageYOffset ||
                        document.documentElement.scrollTop;
                      if (
                        t >= e.offsetTop - e.clientHeight &&
                        t <= e.offsetTop + e.clientHeight
                      ) {
                        var i = 1 - (1.005 * e.offsetTop - t) / e.clientHeight;
                        i >= 0 &&
                          i <= 1 &&
                          ((n.style.opacity = (1.1 * (i - 0.1)).toString()),
                          (n.style.transform = "translateY(".concat(
                            (-550 * (1 - i)).toString(),
                            "px)",
                          )),
                          (r.style.transform = "scale("
                            .concat(
                              (0.25 * (1 - i) + 1).toString(),
                              ") translateY(",
                            )
                            .concat((-440 * (1 - i)).toString(), "px)")),
                          (r.style.opacity = i.toString()));
                      }
                    })),
                (t = !1))
              : r && r.classList.remove("-intersecting");
          }).observe(e);
        }
      })();
    },
    89317: function (e, t, n) {
      "use strict";
      var i =
        (this && this.__importDefault) ||
        function (e) {
          return e && e.__esModule ? e : { default: e };
        };
      (Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.vimeoPlayer = void 0));
      var r = i(n(72273)),
        a = n(14274);
      ((t.vimeoPlayer = function () {
        var e = document.querySelectorAll(".c-video.-vimeoPlayer");
        e.length &&
          e.forEach(function (e) {
            var t,
              n = Number(e.dataset.video),
              i = e.hasAttribute("autoplay"),
              o = e.hasAttribute("controls"),
              s = e.hasAttribute("muted"),
              l = e.hasAttribute("loop"),
              c = e.parentNode;
            n &&
              ((t = new r.default(e, {
                id: n,
                controls: o,
                autopause: !1,
                autoplay: !1,
                muted: s,
                loop: l,
                quality: "auto",
              })),
              i && (0, a.visibiledVideoAutoplay)(e, t),
              t.on("play", function () {
                null == c || c.classList.add("-playing");
              }));
          });
      }),
        (0, t.vimeoPlayer)());
    },
    93055: () => {
      "use strict";
      !(function () {
        var e = document.documentElement,
          t = document.querySelector(".l-header");
        if (t && e) {
          setTimeout(function () {
            (t.classList.remove("-hidden"), t.removeAttribute("style"));
          }, 250);
          var n = document.querySelector(".l-main");
          if (null == n ? void 0 : n.classList.contains("-article")) {
            var i = n.querySelector(".c-heroSec");
            ((null == i ? void 0 : i.classList.contains("-alt")) ||
              (null == i ? void 0 : i.classList.contains("-dark"))) &&
              t.classList.add("-dark");
          }
          var r = 0,
            a = 0;
          window.addEventListener("scroll", function () {
            var n = window.pageYOffset || document.documentElement.scrollTop;
            (n > a && (a = n),
              n > r && n > 100
                ? t.classList.add("-hidden")
                : (!(a - n > 250 || 0 == n) ||
                    t.classList.contains("-blocked") ||
                    e.classList.contains("-serviceBeltAnimating") ||
                    e.classList.contains("-tableOfContentAnimating") ||
                    (t.classList.remove("-hidden"), (a = n)),
                  n > 100
                    ? t.classList.add("-sticked")
                    : t.classList.remove("-sticked")),
              (r = n <= 0 ? 0 : n));
          });
          var o = t.querySelector(".c-messageBelt");
          if (o) {
            var s = o.querySelector(".c-messageBelt_close");
            null == s ||
              s.addEventListener("click", function () {
                e.classList.add("-messageBeltHidden");
              });
          }
          var l = document.createEvent("Event");
          (l.initEvent("resize", !1, !0), window.dispatchEvent(l));
          var c = document.createEvent("Event");
          (c.initEvent("scroll", !1, !0), window.dispatchEvent(c));
        }
      })();
    },
    93184: function (e, t, n) {
      "use strict";
      var i =
        (this && this.__importDefault) ||
        function (e) {
          return e && e.__esModule ? e : { default: e };
        };
      Object.defineProperty(t, "__esModule", { value: !0 });
      var r,
        a = i(n(14847));
      (r = document.querySelectorAll(".c-scopeSec_swiper")) &&
        r.forEach(function (e) {
          (0, a.default)({
            container: e,
            options: {
              spaceBetween: 16,
              threshold: 10,
              pagination: { type: "bullets" },
              breakpoints: { 991: { spaceBetween: 20 } },
            },
          });
        });
    },
    94280: (e, t, n) => {
      "use strict";
      n.r(t);
    },
  },
  (e) => {
    var t;
    ((t = 63482), e((e.s = t)));
  },
]);
