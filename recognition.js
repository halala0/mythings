const labels = {}
for (const [category, entries] of Object.entries({
  数码: '481磁带 482录音机 485光盘机 487手机 508键盘 527台式电脑 528电话 530电子钟 531电子手表 590掌上电脑 592硬盘 598家庭影院 605音乐播放器 613游戏手柄 620笔记本电脑 622镜头盖 632音箱 650麦克风 662调制解调器 664显示器 673鼠标 681笔记本电脑 713复印机 732相机 742打印机 745投影仪 754收音机 759相机 761遥控器 782显示器 826秒表 848录音机 851电视机 872三脚架',
  美妆: '551粉饼 584发夹 585发胶 589吹风机 629口红 631乳液 711香水 838防晒霜 903假发',
  药品: '419创可贴 648药箱 720药瓶',
  日用: '398算盘 401手风琴 402吉他 409时钟 411围裙 412垃圾桶 414背包 417气球 418圆珠笔 422杠铃 429棒球 430篮球 433泳帽 434毛巾 438烧杯 440啤酒瓶 441啤酒杯 443围嘴 445泳衣 446文件夹 447望远镜 453书柜 455瓶盖 457领结 459内衣 462扫帚 463水桶 464皮带扣 470蜡烛 473开罐器 474开衫 477工具箱 478纸箱 486大提琴 488链条 492收纳箱 493抽屉柜 502木屐 503摇酒壶 504马克杯 505咖啡机 507密码锁 512开瓶器 514靴子 515帽子 518头盔 519箱子 521炖锅 526书桌 529纸尿裤 533抹布 534洗碗机 539地垫 543哑铃 544炖锅 545电风扇 546电吉他 549信封 550咖啡机 558长笛 559折叠椅 563钢笔 567平底锅 572高脚杯 574高尔夫球 579钢琴 587锤子 588洗衣篮 591手帕 593口琴 600挂钩 604沙漏 606熨斗 608牛仔裤 610T恤 611拼图 615护膝 618汤勺 619灯罩 630便鞋 633放大镜 635指南针 638连裤袜 643面具 647量杯 651微波炉 655短裙 658手套 659搅拌碗 671山地车 672帐篷 679项链 695挂锁 696画笔 697睡衣 700纸巾 709笔袋 710卷笔刀 719存钱罐 721枕头 722乒乓球 725水壶 728塑料袋 735雨衣 737饮料瓶 738花盆 740电钻 748手提包 750被子 752球拍 760冰箱 767橡皮 768橄榄球 769尺子 770运动鞋 771保险箱 772别针 774凉鞋 778秤 783螺丝 784螺丝刀 786缝纫机 790购物篮 793浴帽 797睡袋 804洗手液瓶 805足球 806袜子 809汤碗 811取暖器 813锅铲 824围巾 828滤网 831沙发 834西装 836太阳镜 837太阳镜 840拖把 841卫衣 842泳衣 846台灯 849茶壶 850毛绒熊 852网球 859烤面包机 868托盘 869风衣 879雨伞 882吸尘器 883花瓶 889小提琴 890排球 892挂钟 893钱包 897洗衣机 898水瓶 899水壶 902哨子 906领带 907酒瓶 909炒锅 910木勺 917漫画书 921书籍 923盘子 968杯子 999卫生纸',
  其他: '928冰淇淋 930面包 937西兰花 938菜花 943黄瓜 945甜椒 947蘑菇 948苹果 949草莓 950橙子 951柠檬 953菠萝 954香蕉 957石榴 963披萨 966红酒 967咖啡 987玉米'
})) {
  for (const entry of entries.split(' ')) {
    labels[parseInt(entry, 10)] = { category, name: entry.replace(/^\d+/, '') }
  }
}

const SCENE_PLACES = {
  453: '书柜',
  492: '收纳箱',
  493: '抽屉柜',
  495: '餐具柜',
  526: '书桌',
  532: '餐桌',
  553: '文件柜',
  564: '卧室',
  648: '药箱',
  760: '冰箱',
  831: '客厅沙发',
  885: '衣帽间',
  894: '衣柜'
}

let loading = null
let worker = null
let serial = 0

function load() {
  if (!loading) {
    loading = new Promise((resolve, reject) => {
      if (window.mythingsWorker) {
        resolve(window.mythingsWorker)
        return
      }
      const script = document.createElement('script')
      script.src = 'ai/offline.js'
      script.onload = () => resolve(window.mythingsWorker)
      script.onerror = () => {
        loading = null
        reject(Error('模型文件不可用'))
      }
      document.head.append(script)
    })
  }
  return loading
}

function surface(w, h = w) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return c.getContext('2d', { willReadFrequently: true })
}

function tensor(image, size, pad) {
  const ctx = surface(size)
  const w = image.naturalWidth || image.width
  const h = image.naturalHeight || image.height
  const scale = (size / Math.max(w, h)) * (pad ? 1.12 : 1)
  const width = pad ? w * scale : size
  const height = pad ? h * scale : size
  ctx.fillStyle = 'white'
  ctx.fillRect(0, 0, size, size)
  ctx.drawImage(image, (size - width) / 2, (size - height) / 2, width, height)
  const pixels = ctx.getImageData(0, 0, size, size).data
  const n = size * size
  const result = new Float32Array(n * 3)
  for (let c = 0; c < 3; c++) {
    const mean = [0.485, 0.456, 0.406][c]
    const sd = [0.229, 0.224, 0.225][c]
    for (let i = 0; i < n; i++) result[i + c * n] = (pixels[i * 4 + c] / 255 - mean) / sd
  }
  return result
}

function extract(image, mask) {
  const w = image.naturalWidth || image.width
  const h = image.naturalHeight || image.height
  const ctx = surface(w, h)
  ctx.drawImage(image, 0, 0)
  if (mask) {
    const small = surface(320)
    const pixels = small.createImageData(320, 320)
    for (let i = 0; i < mask.length; i++) {
      pixels.data[i * 4 + 3] = 255 * ((mask[i] - 0.08) / 0.84)
    }
    small.putImageData(pixels, 0, 0)
    ctx.globalCompositeOperation = 'destination-in'
    ctx.drawImage(small.canvas, 0, 0, w, h)
  }
  const rgba = ctx.getImageData(0, 0, w, h).data
  let l = w, t = h, r = 0, b = 0, count = 0
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (rgba[(y * w + x) * 4 + 3] > 100) {
        l = Math.min(l, x)
        t = Math.min(t, y)
        r = Math.max(r, x)
        b = Math.max(b, y)
        count++
      }
    }
  }
  if (count < w * h * 0.012 || count > w * h * 0.98) return ''
  const crop = surface(r - l + 1, b - t + 1)
  crop.drawImage(ctx.canvas, -l, -t)
  return crop.canvas
}

export async function recognize(image, onCut, signal) {
  const id = ++serial
  const ctx = surface(32)
  ctx.drawImage(image, 0, 0, 32, 32)
  const data = ctx.getImageData(0, 0, 32, 32).data
  let clear = 0
  for (let i = 3; i < data.length; i += 4) if (data[i] < 32) clear++
  const transparent = clear > 80

  const classify = () => {
    const cropped = extract(image)
    if (cropped) onCut(cropped.toDataURL('image/webp', 0.94))
    return cropped || image
  }
  const subject = transparent ? classify() : image
  const blob = await load()
  if (signal?.aborted) return

  if (!worker) {
    const url = URL.createObjectURL(blob)
    worker = new Worker(url)
    URL.revokeObjectURL(url)
  }

  return new Promise((resolve, reject) => {
    const resetWorker = () => {
      worker?.terminate()
      worker = null
    }
    // Keep the ONNX worker alive on user cancel/retry so we avoid reloading 40MB sessions.
    const abort = () => finish()
    const timer = setTimeout(() => {
      resetWorker()
      finish(null, Error('处理超时'))
    }, 45000)

    function finish(result, error) {
      clearTimeout(timer)
      signal?.removeEventListener('abort', abort)
      if (worker && worker._activeId === id) {
        worker.onmessage = null
        worker.onerror = null
      }
      if (error) reject(error)
      else resolve(result)
    }

    if (signal?.aborted) {
      finish()
      return
    }
    signal?.addEventListener('abort', abort, { once: true })

    worker._activeId = id
    worker.onerror = e => {
      resetWorker()
      finish(null, Error(e.message || 'Worker error'))
    }

    const suggestions = []
    worker.onmessage = ({ data: msg }) => {
      if (msg.id !== id) return
      if (msg.error) {
        resetWorker()
        finish(null, Error(msg.error))
        return
      }
      if (msg.mask) {
        const cropped = extract(image, msg.mask)
        onCut(cropped ? cropped.toDataURL('image/webp', 0.94) : '')
        worker.postMessage({ id, cls: tensor(cropped || image, 224, true) })
        return
      }
      if (msg.scene) {
        const [index, score] = msg.ranked[0]
        const location =
          score >= 0.55 && SCENE_PLACES[index] !== suggestions[0]?.name
            ? SCENE_PLACES[index]
            : ''
        finish({ items: suggestions, location })
        return
      }
      for (const [i, score] of msg.ranked) {
        const item = labels[i]
        if (
          item &&
          score >= 0.38 &&
          score >= msg.ranked[0][1] * 0.6 &&
          !suggestions.some(s => s.name === item.name)
        ) {
          suggestions.push({ ...item, score })
        }
      }
      if (transparent) finish({ items: suggestions })
      else worker.postMessage({ id, scene: true, cls: tensor(image, 224, false) })
    }

    worker.postMessage(
      transparent
        ? { id, cls: tensor(subject, 224, true) }
        : { id, seg: tensor(image, 320, false) }
    )
  })
}
