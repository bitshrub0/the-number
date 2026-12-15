function format(num, precision) {
    if (num > 1000000) {
        out = "e"
        mag = Math.floor(Math.log10(num))
        val = Math.pow(10, Math.log10(num) % 1).toFixed(Math.min(mag, 10))
        out = val + out + mag
        return out
    }
    return num.toFixed(precision)
}
function formatTime(num, precision) {
    out = ""
    remainder = num
    units = ["s", "m ", "h ", "d ", "y "]
    unitNums = [60, 3600, 86400, 31536000]
    for (i=3; i >= 0; i--) {
        if (remainder >= unitNums[i]) {
            quot = Math.floor(remainder / unitNums[i])
            out += format(quot) + units[i+1]
            remainder = remainder % unitNums[i]
        }
    }
    out += format(remainder, precision) + units[0]
    return out
}