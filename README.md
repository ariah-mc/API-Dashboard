# Assignment: JavaScript API Dashboard
  
## GENERAL:  
The first five apps in the grid are connected to their respective APIs and successfully fetching their data.  The other three are set up to work, but I haven't set up an account to be able to get the API keys yet, I just have a dummy url in the functions, but adding on the API key would enable all of them  
  
  
## LAYOUT:  
I stayed with the grid layout for desktop, enforcing a 4x2 layout with columns aligning across the two rows.  I copied the aesthetic of an app that I used with the rounded corners on the rows and thin full-height line to divide the row into the individual apps' spaces.  It then switches to flex columns so the apps just simply stack down the screen for mobile
  
  
## ERROR HANDLING:  
There's basic error handling on all the apps, with the three that aren't connected yet displaying their basic error message.  But, for the Random Joke app, I added another message specifically for when a request limit the API has (100 in 15 minutes) is hit (found this when I apparently hit it when I was typing and it was fetching on every keystroke(?))    
  
  
## BUGS & FUTURE IMPLEMENTATION:  
1. Set up accounts with the remaining three APIs and add their keys so everything is functioning 
  
2. Add a ticker symbol input box in the Stock app and format the price display with conventional green/red for price up/down
  
3. Add currency selection fields (from and to) to the Currency app  
  
4. Would need to add a flight number input field to the Flight Tracker app 