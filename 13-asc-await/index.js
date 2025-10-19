const users = [
  { id: 1, name: "john" },
  { id: 2, name: "susan" },
  { id: 3, name: "anna" },
];

const articles = [
  { userId: 1, articles: ["one", "two", "three"] },
  { userId: 2, articles: ["four", "five"] },
  { userId: 3, articles: ["six", "seven", "eight", "nine"] },
];

const getUser = (name) => {
  return new Promise((resolve, reject) => {
    const user = users.filter((user) => user.name === name);
    if (user.length > 0) {
      return resolve(user);
    } else {
      return reject(`no such user with name ${name} `);
    }
  });
};

const getArticles = (userId) => {
  return new Promise((resolve, reject) => {
    const article = articles.find((article) => article.userId === userId);
    if (article) {
      return resolve(article);
    } else {
      return reject(`no such aritcle with userid ${userId}`);
    }
  });
};


// then and catch

// getUser("anna")
//   .then((data) => console.log(data))
//   .catch((err) => console.log(err));

// getArticles(4)
//   .then((data) => console.log(data))
//   .catch((error) => console.log(error));


// asc await
  const getData = async()=>{
    try {
      const user= await getUser('anna')
      console.log(user)
      const article = await getArticles(1)
      console.log(article)
    } catch (error) {
      console.log(error)
      
    }

  }

  getData()