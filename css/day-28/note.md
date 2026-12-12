# 1. Responsive Design

- Responsive deisgn means creating a website that automatically adjust its appearance according to different screen sizes. (Mobile, Tablet, Laptop, Desktop)

# 2. Media Query

A media query is a css technique that allows us to apply different styles depending on the screen size.

- min-width: = minimum width of the screen size
- max-width: = maximum width of the screen size

## What is the difference between min-wdith and max-width

min-wdith(600px) max-width(600px)
minimum width maximum width
larger screen sizes smaller screen size
600px or larger 600px or smaller

# 3. How to use min-width and max-width together

@media (min-width: 601px) and (max-width: 900px) {
body {
background-color: lightgreen;
}
}

# 4. Break Points

A break point is a screen width where we decide to change the website layout.

Device = Width
Mobile = 480px
Tablet = 768px
Laptop = 1024px
Desktop = 1200px

5. Mobile-first design

there are two ways to write responsive design

1. Desktop-first: First we design for desktop screen size, then we adjust it for smaller screens.
2. Mobile-first: First we design for mobile screen size, then we adjust it for larger screens
