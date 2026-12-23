import isOdd from "is-odd"
import pad from "left-pad"
import isNumber from "is-number"

async function label(n: number) {
  await Pulse.sleep(1)
  return isNumber(n) && isOdd(n) ? "奇数" : "偶数"
}
const nums = [5, 8, 21]
const labels = await Promise.all(nums.map(label))
const Page = ({ list }) => <ul>{list.map((l, i) => <li>{pad(nums[i], 3, '0')} は{l}</li>)}</ul>
console.log(Pulse.render(<Page list={labels} />))
