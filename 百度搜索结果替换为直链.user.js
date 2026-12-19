// ==UserScript==
// @name         百度搜索结果替换为直链
// @namespace    https://github.com/l619534951/TamperMonkeyScripts
// @version      1.1
// @description  百度搜索结果页面，搜索链接替换为直链
// @author       brandon
// @match        *.baidu.com/s?*
// @connect      e.e
// @grant        GM_xmlhttpRequest
// ==/UserScript==

(function () {
  'use strict';

  const replaceWithRealUrl = function () {
    const linkTags = getAllLinkTag()
    linkTags.forEach(linkTag => replaceRealUrlFor(linkTag))
  }

  const replaceRealUrlFor = async function (linkTag) {
    const originUrl = linkTag.href.replace(/^http:/, "https:")
    return new Promise(resolve => {
      GM_xmlhttpRequest({
        url: originUrl,
        headers: {"Accept": "*/*", "Referer": originUrl},
        method: "GET",
        timeout: 10000,
        onerror: (rsp) => {
          const errText = rsp.error;
          if (errText.includes("Refused to connect to")) {
            const newUrl = errText.match(/Refused to connect to "(.*?)"/)[1]
            if (newUrl) {
              linkTag.href = newUrl
            }
          }
          resolve()
        },
        onload: function (rsp) {
          if (rsp.status === 200) {
            linkTag.href = rsp.finalUrl
          }
          resolve()
        }
      })
    })
  }

  const getAllLinkTag = function () {
    let linkTags = [...document.querySelectorAll("a")]
    linkTags = linkTags.filter(item => {
      // https://www.baidu.com/link?
      return item?.hostname === "www.baidu.com" && item?.pathname === "/link"
    })
    return linkTags
  }

  const getMainResultItems = function () {
    const selector = '.c-container.xpath-log.new-pmd'
    return [...document.querySelectorAll(selector)]
  }

  const getHostname = function (url) {
    const a = document.createElement('a')
    a.href = url
    return a.hostname
  }

  const hideLowQualityResult = function () {
    const blockList = ["jb51.net"]
    getMainResultItems().forEach(resultItem => {
      // const hostname = resultItem.querySelector('a')?.hostname
      const realUrl = resultItem.getAttribute('mu')
      const isBlockUrl = realUrl && blockList.some(blockDomain => getHostname(realUrl).endsWith(blockDomain))
      if (isBlockUrl) {
        resultItem.style.filter = "blur(3px)"
        resultItem.style.cursor = 'not-allowed'
        resultItem.style.pointerEvents = 'none'
        resultItem.style.userSelect = 'none'
      }
    })
  }

  replaceWithRealUrl()
  hideLowQualityResult()
})();
