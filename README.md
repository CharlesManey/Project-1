This was a fantastic project trying to implement all we have learned so far into a single assignment! I really enjoy the FrontEnd Mentor challenges as well!
I faced a couple of challenges in this project with the leaflet map and making it render the way I wanted to, I also wasted a lot of geo api credits refreshing the page.
In this project I chose to start with making my design match the FrontEnd Mentor specifications while getting some practice with tailwind css.
I then moved on to creating my async fetch request from Geo Ipify API, this was my first time using an API key so I had to troubleshoot a bit and do some research before I got it working correctly.
Figuring out how to make the parameters work correctly with the fetch was a little tricky. Everything else in the function was pretty straight forward from what we learned already with async/await.
I decided to created some basic error handler functions next and add those to my fetch function.
Next I moved on to my main.ts and started to pull it all together by creating an initial map function that would load the users location first.
It took quite a bit of time to figure out how to get the leaflet map to take up the desired amount of screen space and sometimes wouldn't display at all.
Finally with some tailwind research I was able to set it to 2/3s of the page and keep the header at 1/3.
Setting the map up was extremely easy and had a lot more features than I had time to implement, it's a fantastic free API.
Next I needed a function that would update the UI and display the desired details from the Geo IP API.
I started by deconstructing the fetched API data into ip, location, and isp, then I grabbed the html elements by their ID and edited their textContent with the matching data.
This function then changed the map view and marker based on the Latitude and Longitude of the data.
At this point it was time to move on to my event listener for the search bar. 
This was pretty simple, just a bit different in TypeScript.
I added some basic form validation that wouldn't let the user enter a blank field.
I called my fetch function for the input and then if data was returned it called my updateUI function.
I called these outside of the event listener as well to load the user's location on initial page load without passing input as a parameter.
This was a challenging and fun experience! can't wait to see what react can do!
- Charles Maney -
