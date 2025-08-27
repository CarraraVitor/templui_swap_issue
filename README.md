This is a minimal example that illustrates a bug in the MutationObserver initial setup for the Sheet (former Drawer) Component.

### The Bug:
Because the Sheet has the field InitialOpen = true, one would expect that the drawer gets opened as soon as the DOM content loads.
But this is not the case.
As pointed in the issue, the MutationObserver actually observes for the first change on the body AFTER everything already got loaded.
In this example, that is illustrated by having a Sheet with the InitialOpen field set to true and a button that triggers an HTMX request. 
The HTMX swap that happens with the response will cause a change in the document.body. 
This change will be caught by the MutationObserver and only then the Sheet will be opened.

These steps demonstrate the issue:
- run
    ```sh
    make dev
    ```
- Go to http://localhost:8000
- Notice that the Sheet/Drawer is NOT open by default
- Click the "change" button
- Some Other part of the body gets changed by way of htmx swap
- The Drawer/Sheet opens

If more evidence is necessary, you can check the console and see that the line "Runnig MutationObserver Callback" only gets printed AFTER the htmx swap.

Also, commenting out the current script tag in the Script() function for the Sheet component and uncommenting the line bellow that, 
will swap the MutationObserver for addEventListener("DOMContentLoaded"), allowing for the comparison in behavior. 

--- 
### ORIGINAL ISSUE:
Drawer/Sheet Initial Setup Doesn't Run on Page Load
https://github.com/templui/templui/issues/392


### Environment
go          go version go1.24.3 linux/amd64
templ       v0.3.865
templui     v0.93.0
tailwindcss v4.1.8

