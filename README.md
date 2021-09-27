# my-rss-feed
My RSS feed helps you to follow news from your favorite websites and blogs. 

**Prerequisites:** [Java 12](https://www.oracle.com/java/technologies/javase/jdk12-archive-downloads.html) and [Node.js vs14](https://nodejs.org/) and mongoDb.

## Getting Started

To install this application, run the following commands:

```bash
git clone https://github.com/superChaimae/my-rss-feed.git
cd my-rss-feed
```

This will get a copy of the project installed locally. To install all of its dependencies and start each app, follow the instructions below.

To run the server, cd into the `server` folder and run:
 
```bash
mvn compile
mvn exec:java -Dexec.mainClass=com.rss.fedd.rss.RssApplication
```

To run the client, cd into the `client` folder and run:
 
```bash
npm install && npm run start

To run the dataBase

The project uses MongoDB as a database. If you are on Mac and using Homebrew package manager the installation is as simple as brew install mongodb.
