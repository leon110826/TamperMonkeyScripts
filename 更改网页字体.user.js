// ==UserScript==
// @name         更改网页字体
// @namespace    https://github.com/l619534951/TamperMonkeyScripts
// @version      1.1
// @description  更该页面字体为微软雅黑优先或者鸿蒙字体优先，为了防止影响字体图标，不使用!important
// @author       野猪
// @match        */*
// @grant        GM_registerMenuCommand
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_openInTab
// ==/UserScript==

(function () {
  'use strict';
  const MiSansVFFontFamily = '"MiSans VF", "微软雅黑"'
  const YaHeiFontFamily = '"Microsoft YaHei", "微软雅黑"'
  const PingFangFamily = '"苹方-简"'
  const HarmonyFontFamily = '"HarmonyOS Sans SC"'
  const JBMono = '"JetBrains Mono"'
  const CascadiaCode = '"Cascadia Code"'
  const CascadiaMono = '"Cascadia Mono"'
  const miSansVFFirst = `*{font-family: ${MiSansVFFontFamily}, sans-serif}`
  const yaheiFirst = `*{font-family: "Arial", ${YaHeiFontFamily}, sans-serif}`
  const pingfangFirst = `*{font-family: "Arial",${PingFangFamily}, sans-serif}`
  const harmonyFirst = `*{font-family: "Arial", ${HarmonyFontFamily}, "Microsoft YaHei", "微软雅黑", sans-serif}`
  const jbMonoFirst = `*{font-family: ${JBMono}, sans-serif}`
  const cascadiaCodeFirst = `*{font-family: ${CascadiaCode} }`
  const cascadiaMonoFirst = `*{font-family: ${CascadiaMono} }`

  const isYaheiFist = () => {
    return GM_getValue("fontFamily", "yh") === "yh"
  }

  const setStyle = () => {
    const styleEl = document.createElement('style');
    styleEl.id = "user-font-family-settings"
    const fm = GM_getValue("fontFamily", "yh")
    switch (fm) {
      case "mi":
        styleEl.innerHTML = miSansVFFirst
        break
      case "yh":
        styleEl.innerHTML = yaheiFirst
        break
      case "hm":
        styleEl.innerHTML = harmonyFirst
        break
      default:
      case "pf":
        styleEl.innerHTML = pingfangFirst
        break
    }

    let headEl = document.querySelector('head')
    headEl.querySelector(`#${styleEl.id}`)?.remove()
    headEl.appendChild(styleEl)
  }

  const setMiSansPriority = () => {
    if (document.fonts.check(`12px ${MiSansVFFontFamily}`)) {
      GM_setValue("fontFamily", "mi")
      setStyle();
      showToast('设置【MiSans VF字体优先】成功')
    } else {
      alert('你的设备没有安装MiSans VF字体字体，设置MiSans VF字体字体优先失败。')
    }
  }

  const setYaHeiPriority = () => {
    if (document.fonts.check(`12px ${YaHeiFontFamily}`)) {
      GM_setValue("fontFamily", "yh")
      setStyle();
      showToast('设置【微软雅黑字体优先】成功')
    } else {
      alert('你的设备没有安装微软雅黑字体，设置微软雅黑字体优先失败。')
    }
  }

  const setPingFangPriority = () => {
    if (document.fonts.check(`12px ${PingFangFamily}`)) {
      GM_setValue("fontFamily", "pf")
      setStyle();
      showToast('设置【苹方字体优先】成功')
    } else {
      alert('你的设备没有安装苹方字体，设置苹方字体优先失败。')
    }
  }

  const setHarmonyPriority = () => {
    if (document.fonts.check(`12px ${HarmonyFontFamily}`)) {
      GM_setValue("fontFamily", "hm")
      setStyle()
      showToast('设置【鸿蒙字体优先】成功')
    } else {
      alert('你的设备没有安装鸿蒙字体，设置鸿蒙字体优先失败。')
    }
  }

  const getHarmonyFont = () => {
    GM_openInTab('https://developer.harmonyos.com/cn/docs/design/font-0000001157868583', {active: true})
  }

  const registerMenu = () => {
    GM_registerMenuCommand("MiSans VF优先", setMiSansPriority, '')
    GM_registerMenuCommand("微软雅黑优先", setYaHeiPriority, '')
    GM_registerMenuCommand("苹方优先", setPingFangPriority, '')
    GM_registerMenuCommand("鸿蒙字体优先", setHarmonyPriority, '')
    GM_registerMenuCommand("下载鸿蒙字体", getHarmonyFont, '')
  }

  const showToast = (text, durationMillis) => {
    const rootDiv = document.createElement('div')
    const toastDiv = document.createElement('div')
    const rootStyle = rootDiv.style
    const toastStyle = toastDiv.style

    rootStyle.position = 'fixed'
    rootStyle.width = '100%'
    rootStyle.height = '100%'
    rootStyle.left = '0'
    rootStyle.top = '0'
    rootStyle.display = 'flex'
    rootStyle.justifyContent = 'center'
    rootStyle.alignItems = 'center'
    rootStyle.zIndex = '9999999'

    toastStyle.padding = '24px'
    toastStyle.borderRadius = '24px'
    toastStyle.background = 'bisque'
    toastStyle.color = 'black'
    toastStyle.fontSize = '24px'
    toastStyle.lineHeight = '24px'

    toastDiv.innerText = text
    rootDiv.appendChild(toastDiv)
    document.body.appendChild(rootDiv)

    if (durationMillis === void 0 || durationMillis === null || durationMillis <= 0) {
      durationMillis = 2000
    }
    setTimeout(() => rootDiv.remove(), durationMillis)
  }


  setStyle();
  registerMenu();
})();
