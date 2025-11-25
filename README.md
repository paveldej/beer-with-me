# Backend and Frontend Template

Latest version: https://git.chalmers.se/courses/dit342/group-00-web

This template refers to itself as `group-00-web`. In your project, use your group number in place of `00`.

## Project Structure

| File        | Purpose           | What you do?  |
| ------------- | ------------- | ----- |
| `server/` | Backend server code | All your server code |
| [server/README.md](server/README.md) | Everything about the server | **READ ME** carefully! |
| `client/` | Frontend client code | All your client code |
| [client/README.md](client/README.md) | Everything about the client | **READ ME** carefully! |
| [docs/LOCAL_DEPLOYMENT.md](docs/LOCAL_DEPLOYMENT.md) | Local production deployment | Deploy your app local in production mode |

## Requirements

The version numbers in brackets indicate the tested versions but feel free to use more recent versions.
You can also use alternative tools if you know how to configure them (e.g., Firefox instead of Chrome).

* [Git](https://git-scm.com/) (v2) => [installation instructions](https://www.atlassian.com/git/tutorials/install-git)
  * [Add your Git username and set your email](https://docs.github.com/en/get-started/git-basics/setting-your-username-in-git)
    * `git config --global user.name "YOUR_USERNAME"` => check `git config --global user.name`
    * `git config --global user.email "email@example.com"` => check `git config --global user.email`
  * > **Windows users**: We recommend to use the [Git Bash](https://www.atlassian.com/git/tutorials/git-bash) shell from your Git installation or the Bash shell from the [Windows Subsystem for Linux](https://docs.microsoft.com/en-us/windows/wsl/install-win10) to run all shell commands for this project.
* [Chalmers GitLab](https://git.chalmers.se/) => Login with your **Chalmers CID** choosing "Sign in with" **Chalmers Login**. (contact [support@chalmers.se](mailto:support@chalmers.se) if you don't have one)
  * DIT342 course group: https://git.chalmers.se/courses/dit342
  * [Setup SSH key with Gitlab](https://docs.gitlab.com/user/ssh/#generate-an-ssh-key-pair)
    * Create an SSH key pair `ssh-keygen -t ed25519 -C "email@example.com"` (skip if you already have one)
    * Add your public SSH key to your Gitlab profile under https://git.chalmers.se/-/user_settings/ssh_keys
    * Make sure the email you use to commit is registered under https://git.chalmers.se/-/profile/emails
  * Checkout the [Backend-Frontend](https://git.chalmers.se/courses/dit342/group-00-web) template `git clone git@git.chalmers.se:courses/dit342/group-00-web.git`
* [Server Requirements](./server/README.md#Requirements)
* [Client Requirements](./client/README.md#Requirements)

## Getting started

```bash
# Clone repository
git clone git@git.chalmers.se:courses/dit342/group-00-web.git

# Change into the directory
cd group-00-web

# Setup backend
cd server && npm install
npm run dev

# Setup frontend
cd client && npm install
npm run serve
```

> Check out the detailed instructions for [backend](./server/README.md) and [frontend](./client/README.md).

## Visual Studio Code (VSCode)

Open the `server` and `client` in separate VSCode workspaces or open the combined [backend-frontend.code-workspace](./backend-frontend.code-workspace). Otherwise, workspace-specific settings don't work properly.

## System Definition (MS0)

### Purpose

Beer with me is an aplication that allows users to explore different bar/resturant locations and use the "Beer With Me" feature to meet up and socialize with others close by (users can specify a bar and the preferred time of meetup). Furthermore users can post reviews of these bars/restaurants. 

### Pages

* Home page: A list of bars with a short description and a search bar for finding bars.
* Specific bar page: Full description of the bars together with the list of reviews
* "Beer With Me" page: Where users can discover/make posts for fellow beer enthousiasts to see.

### Entity-Relationship (ER) Diagram

![ER Diagram](./images/er_diagram.png)

## Backend (MS1)

### Advanced feature proposal - Post Chatrooms
  
  Since the vision of our project is to connect people we believe that the option for multiple people to communicate via text would be beneficial for our system.

  #### Backend
  
  We are planning to use **WebSockets** via [socket.io](https://socket.io/), which allows bidirectional real-time
communication between the server and clients. We will create new routers for chats
and messages, add authorization middleware (checking whether users are subscribed to the
post), to guarantee that only users subscribed to that post and the post’s creator can
access it.
- Our new endpoints will be:
  - **GET** “.../api/v1/posts/:post_id/chatroom/messages"
  - **POST** “.../api/v1/posts/:post_id/chatroom/messages
  - **DELETE** ““.../api/v1/posts/:post_id/chatroom/messages/:message_id”
#### Frontend
  Upon clicking on a **BeerWithMe post**, there would be a button to go to the group chat of that particular post. Only users who subscribe to a post are added to the chatroom, and every post has a chatroom (even if empty) by default. Here we would see the content of the messages as well as the usernames of the user who sent that particular message (with possibly the timestamp of the message sent). Below would be a simple bar input field for users to write their messages and a button to send it. 
  
  Furthermore, all updates, including incoming messages, would be shown “immediately”, meaning that users would not need to refresh the page to receive incoming messages. 
## Teaser (MS3)

![Teaser](./images/teaser.png)
