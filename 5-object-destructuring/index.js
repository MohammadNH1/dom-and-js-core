const bob = {
  first: 'bob',
  last: 'sanders',
  city: 'chicago',
  siblings: {
    sister: 'kelly',
  },
};


const {first:firstName,last,city,siblings:{sister:favouriteSibling}} = bob;
console.log(firstName,last,city,favouriteSibling)