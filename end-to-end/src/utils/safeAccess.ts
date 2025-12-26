// 安全访问可选属性的辅助函数

export const safeDate = (dateString: string | undefined): string => {
  if (!dateString) return 'N/A'
  try {
    return new Date(dateString).toLocaleString()
  } catch {
    return 'Invalid Date'
  }
}

export const safeDateString = (dateString: string | undefined): string => {
  if (!dateString) return 'N/A'
  try {
    return new Date(dateString).toLocaleDateString()
  } catch {
    return 'Invalid Date'
  }
}

export const safeNumber = (num: number | undefined): string => {
  if (num === undefined || num === null) return '0'
  return num.toLocaleString()
}

export const safeString = (str: string | undefined, fallback: string = 'N/A'): string => {
  return str || fallback
}