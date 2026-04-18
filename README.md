# api-assignment
[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/kbrBkp32)
## Creating an API

As we've discussed in class, an API is how clients will access resources in the backend. For our purposes this is simply the database, but in production environments this can contain multiple databases, services, and other privileged information. For this assignment I'd like you to create an API, similar to what we've done in class. I'd like it to contain 5 routes, one for each of our database CRUD operations:
- Get an item
- Get all items
- Create an item
- Update an item
- Delete an item

 These routes should all interface with an SQLite database where the operation will be performed. The database should have at least 1 table with at least 2 columns. Use the proper HTTP request method types for each operation (post for create, get for read, etc.). For requests that accept a body instead of URL params you can use JSON formatted bodies. There is no need to write a front end for this API, instead you can use a tool like [Postman](https://www.postman.com/downloads/). Push to GitHub and submit the repository URL to D2L, no need to enable GitHub pages. 