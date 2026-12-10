// Official GSAP seamless horizontal loop, without the optional Draggable path.
// Source: https://gsap.com/docs/v3/HelperFunctions/helpers/seamlessLoop/
// Uses gsap.utils.wrap() to send each item back to the other side.

export function horizontalLoop(items, config) {
  const gsap = window.gsap;
  let timeline;
  items = gsap.utils.toArray(items);
  config = config || {};
  gsap.context(() => {
    const onChange = config.onChange;
    let lastIndex = 0;
    const tl = gsap.timeline({
      repeat: config.repeat,
      paused: config.paused,
      defaults: { ease: 'none' },
      onReverseComplete: () => tl.totalTime(tl.rawTime() + tl.duration() * 100),
      onUpdate: onChange && function onLoop() {
        const i = tl.closestIndex();
        if (lastIndex !== i) {
          lastIndex = i;
          onChange(items[i], i);
        }
      },
    });
    const length = items.length;
    const startX = items[0].offsetLeft;
    const times = [];
    const widths = [];
    const spaceBefore = [];
    const xPercents = [];
    let curIndex = 0;
    let indexIsDirty = false;
    const center = config.center;
    const pixelsPerSecond = (config.speed || 1) * 100;
    const snap = config.snap === false ? value => value : gsap.utils.snap(config.snap || 1);
    const container = center === true ? items[0].parentNode : gsap.utils.toArray(center)[0] || items[0].parentNode;
    let totalWidth;
    let timeWrap;
    let timeOffset = 0;

    const getTotalWidth = () => items[length - 1].offsetLeft
      + xPercents[length - 1] / 100 * widths[length - 1]
      - startX
      + spaceBefore[0]
      + items[length - 1].offsetWidth * gsap.getProperty(items[length - 1], 'scaleX')
      + (parseFloat(config.paddingRight) || 0);

    function populateWidths() {
      let previous = container.getBoundingClientRect();
      items.forEach((el, i) => {
        widths[i] = parseFloat(gsap.getProperty(el, 'width', 'px'));
        xPercents[i] = snap(parseFloat(gsap.getProperty(el, 'x', 'px')) / widths[i] * 100 + gsap.getProperty(el, 'xPercent'));
        const box = el.getBoundingClientRect();
        spaceBefore[i] = box.left - (i ? previous.right : previous.left);
        previous = box;
      });
      gsap.set(items, { xPercent: i => xPercents[i] });
      totalWidth = getTotalWidth();
    }

    function populateOffsets() {
      timeOffset = center ? tl.duration() * (container.offsetWidth / 2) / totalWidth : 0;
      if (center) {
        times.forEach((time, i) => {
          times[i] = timeWrap(tl.labels[`label${i}`] + tl.duration() * widths[i] / 2 / totalWidth - timeOffset);
        });
      }
    }

    function getClosest(values, value, wrap) {
      let i = values.length;
      let closest = 1e10;
      let index = 0;
      while (i--) {
        let distance = Math.abs(values[i] - value);
        if (distance > wrap / 2) distance = wrap - distance;
        if (distance < closest) {
          closest = distance;
          index = i;
        }
      }
      return index;
    }

    function populateTimeline() {
      tl.clear();
      for (let i = 0; i < length; i += 1) {
        const item = items[i];
        const curX = xPercents[i] / 100 * widths[i];
        const distanceToStart = item.offsetLeft + curX - startX + spaceBefore[0];
        const distanceToLoop = distanceToStart + widths[i] * gsap.getProperty(item, 'scaleX');
        tl.to(item, {
          xPercent: snap((curX - distanceToLoop) / widths[i] * 100),
          duration: distanceToLoop / pixelsPerSecond,
        }, 0)
          .fromTo(item, {
            xPercent: snap((curX - distanceToLoop + totalWidth) / widths[i] * 100),
          }, {
            xPercent: xPercents[i],
            duration: (curX - distanceToLoop + totalWidth - curX) / pixelsPerSecond,
            immediateRender: false,
          }, distanceToLoop / pixelsPerSecond)
          .add(`label${i}`, distanceToStart / pixelsPerSecond);
        times[i] = distanceToStart / pixelsPerSecond;
      }
      timeWrap = gsap.utils.wrap(0, tl.duration());
    }

    function refresh(deep) {
      const progress = tl.progress();
      tl.progress(0, true);
      populateWidths();
      if (deep) populateTimeline();
      populateOffsets();
      tl.progress(progress, true);
    }

    function onResize() {
      refresh(true);
    }

    gsap.set(items, { x: 0 });
    populateWidths();
    populateTimeline();
    populateOffsets();
    window.addEventListener('resize', onResize);

    function toIndex(index, vars) {
      const options = vars || {};
      if (Math.abs(index - curIndex) > length / 2) index += index > curIndex ? -length : length;
      const newIndex = gsap.utils.wrap(0, length, index);
      let time = times[newIndex];
      if ((time > tl.time()) !== (index > curIndex) && index !== curIndex) {
        time += tl.duration() * (index > curIndex ? 1 : -1);
      }
      if (time < 0 || time > tl.duration()) options.modifiers = { time: timeWrap };
      curIndex = newIndex;
      options.overwrite = true;
      return options.duration === 0 ? tl.time(timeWrap(time)) : tl.tweenTo(time, options);
    }

    tl.toIndex = (index, vars) => toIndex(index, vars);
    tl.closestIndex = (setCurrent) => {
      const index = getClosest(times, tl.time(), tl.duration());
      if (setCurrent) {
        curIndex = index;
        indexIsDirty = false;
      }
      return index;
    };
    tl.current = () => (indexIsDirty ? tl.closestIndex(true) : curIndex);
    tl.next = vars => toIndex(tl.current() + 1, vars);
    tl.previous = vars => toIndex(tl.current() - 1, vars);
    tl.times = times;
    tl.progress(1, true).progress(0, true);
    if (config.reversed) {
      tl.vars.onReverseComplete();
      tl.reverse();
    }
    tl.closestIndex(true);
    lastIndex = curIndex;
    if (onChange) onChange(items[curIndex], curIndex);
    timeline = tl;
    return () => window.removeEventListener('resize', onResize);
  });
  return timeline;
}
