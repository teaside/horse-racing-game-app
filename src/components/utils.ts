const getRandomColor = (): string => {
  const colors = [
    'red',
    'blue',
    'green',
    'yellow',
    'orange',
    'purple',
    'pink',
    'brown',
    'gray',
    'black',
    'white',
    'cyan',
    'magenta',
    'lime',
    'navy',
    'maroon',
    'olive',
    'teal',
    'silver',
    'gold',
  ]
  return colors[Math.floor(Math.random() * colors.length)] || 'red'
}

export { getRandomColor }
