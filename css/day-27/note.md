# 1. Z-Index

Z-Index determines which element appears in front of another element.

- we use z-index with postion (relative, absolute, and fixed)
- by default the z-index number of each element is 1

# 2. CSS Gradient

A gradient is a smooth transition between two or more colors

- There are 3 types of gradients in css
  1. linear-gradient:
  - a linear gradient transition colors along straight line
  - background: linear-gradient(direction
    to right,
    to left,
    to top,
    to bottom,
    , color1, color2)
    - direction: we can use angles
      - 0deg => bottom to top
      - 90deg => left to right
      - 180deg => top to bottom
      - 270deg => right to left

    color stops: you can control exactly where each color begins and ends using percentage.

    background: linear-gradient(to right, blue 0%, purple 50%, pink 100%)
  2. radial-gradient:
  - it spreads outward from a centeral point usually in a circular elliptical shape
  - background: radial-gradient(shape, 1. circle  
     2. ellipse  
     color1, color2, color3)
  3. conic-gradient:
  - a conic gradient transition between colors, arround a centeral point, similar to the colors on a spinning wheel
  - backgound: conic-gradient(red, yellow, blue, black)
