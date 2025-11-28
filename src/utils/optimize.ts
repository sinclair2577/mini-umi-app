/**
 * 节流，n秒内只运行一次，若在n秒内重复触发，只有一次生效
 * 通过使用时间戳+定时器的方式实现
 * @param fn 待优化函数
 * @param delay 函数再次触发延迟
 * @returns
 */
export function throttled<T extends any[]>(
  fn: (...args: T) => void,
  delay: number,
): (...args: T) => void {
  let timer: NodeJS.Timeout | null = null;
  let startTime: number = Date.now();
  return function (this: any, ...args: T) {
    let curTime = Date.now();
    let remaining = delay - (curTime - startTime); // 在n秒内只执行一次距离第一次执行的剩余时间
    let context = this;
    if (remaining <= 0) {
      fn.apply(context, args);
      startTime = curTime;
    } else if (!timer) {
      // 保证最后一次可以再次执行
      timer = setTimeout(() => {
        fn.apply(context, args);
        startTime = Date.now();
        timer = null;
      }, remaining);
    }
  };
}

/**
 * 防抖，n秒内连续触发函数则重新计时，取最后一次执行操作
 * @param fn
 * @param delay
 * @returns
 */
export function debounce<T extends any[]>(
  fn: (...args: T) => void,
  delay: number,
): (...args: T) => void {
  let timer: any;
  return function (this: any, ...args: T) {
    let context = this;
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(context, args);
    }, delay);
  };
}

/**
 * 数组去重
 * @param arr 待去重数组
 */
export function removeRepeat<T extends any>(arr: Array<T>, item: string) {
  switch (item) {
    case 'filter':
      return arr.filter((item: T, index: number, array: Array<T>) => {
        return index === array.indexOf(item);
      });
    case 'splice':
      for (let i = 0; i < arr.length - 1; i++) {
        for (let j = i + 1; j < arr.length; j++) {
          if (arr[i] === arr[j]) {
            arr.splice(i, 1);
            j--;
          }
        }
      }
  }
}

/**
 * 数组扁平化
 * @param arr 待扁平化数组
 * @returns 递归处理后的嵌套数组
 */
export function flatten<T>(arr: Array<T>): Array<T> {
  let result: Array<T> = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] instanceof Array) {
      result = result.concat(flatten(arr[i] as Array<T>));
    } else {
      result.push(arr[i]);
    }
  }
  return result;
}

export function NewPromise(executor: Function): {
  var self = this;
  self.status = 'pending';
  self.data = undefined;
  self.onResolvedCallback=[];
  self.onRejectedCallback = []

  function resolve(value) {
    if(self.status === 'pending') {
      self.status = 'resolved';
      self.data = value;
      for(var i=0;i<self.onResolvedCallback.length;i++) {
        self.onResolvedCallback[i](value)
      }
    }
  }
  function rejected(reason) {

  }
  try {
    executor(resolve,rejected)
  } catch (error) {
    rejected(error)
  }


}
