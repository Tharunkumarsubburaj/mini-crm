// Joins class names and skips empty values: cn('a', cond && 'b', undefined) -> 'a b'
const cn = (...classes) => classes.filter(Boolean).join(' ')

export default cn
