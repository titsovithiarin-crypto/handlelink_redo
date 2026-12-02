
const products = [
    {
        id: 1,
        name: "Iron Man",
        price: 999,
        code: "MAR-001",
        img: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/346-iron-man.jpg"
    },
    {
        id: 2,
        name: "Spider-Man",
        price: 899,
        code: "MAR-002",
        img: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/620-spider-man.jpg"
    },
    {
        id: 3,
        name: "Thor",
        price: 950,
        code: "MAR-003",
        img: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/659-thor.jpg"
    },
    {
        id: 4,
        name: "Hulk",
        price: 850,
        code: "MAR-004",
        img: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/332-hulk.jpg"
    },
    {
        id: 5,
        name: "Captain America",
        price: 799,
        code: "MAR-005",
        img: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/149-captain-america.jpg"
    },
    {
        id: 6,
        name: "Black Widow",
        price: 699,
        code: "MAR-006",
        img: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/107-black-widow.jpg"
    },
    {
        id: 7,
        name: "Hawkeye",
        price: 650,
        code: "MAR-007",
        img: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/313-hawkeye.jpg"
    },
    {
        id: 8,
        name: "Wolverine",
        price: 899,
        code: "MAR-008",
        img: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/717-wolverine.jpg"
    },
    {
        id: 9,
        name: "Deadpool",
        price: 950,
        code: "MAR-009",
        img: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/213-deadpool.jpg"
    },
    {
        id: 10,
        name: "Doctor Strange",
        price: 899,
        code: "MAR-010",
        img: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/226-doctor-strange.jpg"
    },
    {
        id: 11,
        name: "Black Panther",
        price: 850,
        code: "MAR-011",
        img: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/106-black-panther.jpg"
    },
    {
        id: 12,
        name: "Captain Marvel",
        price: 899,
        code: "MAR-012",
        img: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/156-captain-marvel.jpg"
    },
    {
        id: 13,
        name: "Scarlet Witch",
        price: 999,
        code: "MAR-013",
        img: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/579-scarlet-witch.jpg"
    },
    {
        id: 14,
        name: "Vision",
        price: 799,
        code: "MAR-014",
        img: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/697-vision.jpg"
    },
    {
        id: 15,
        name: "Ant-Man",
        price: 699,
        code: "MAR-015",
        img: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/30-ant-man.jpg"
    },
    {
        id: 16,
        name: "Wasp",
        price: 699,
        code: "MAR-016",
        img: "https://i.pinimg.com/736x/f6/47/0b/f6470b3c9ea879dbb86b3d7c2c922a28.jpg"
    },
    {
        id: 17,
        name: "Falcon",
        price: 750,
        code: "MAR-017",
        img: "https://i.pinimg.com/736x/68/1d/d7/681dd7811bc1222cad5a6da79fd3fe78.jpg"
    },
    {
        id: 18,
        name: "Winter Soldier",
        price: 799,
        code: "MAR-018",
        img: "https://i.pinimg.com/736x/74/f6/86/74f6869e776c8fe4cb3c97dc159576bb.jpg"
    },
    {
        id: 19,
        name: "War Machine",
        price: 850,
        code: "MAR-019",
        img: "https://i.pinimg.com/1200x/b8/e4/50/b8e450362504df40ab2cb0686843d27e.jpg"
    },
    {
        id: 20,
        name: "Star-Lord",
        price: 750,
        code: "MAR-020",
        img: "https://i.pinimg.com/736x/30/a3/13/30a3134997932a100380135c2fe8b74a.jpg"
    },
    {
        id: 21,
        name: "Gamora",
        price: 799,
        code: "MAR-021",
        img: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/275-gamora.jpg"
    },
    {
        id: 22,
        name: "Groot",
        price: 699,
        code: "MAR-022",
        img: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/303-groot.jpg"
    },
    {
        id: 23,
        name: "Rocket Raccoon",
        price: 750,
        code: "MAR-023",
        img: "https://i.pinimg.com/736x/b3/3f/fd/b33ffde15729f8850086286fb4e53c95.jpg"
    },
    {
        id: 24,
        name: "Drax",
        price: 699,
        code: "MAR-024",
        img: "https://i.pinimg.com/736x/08/80/77/088077c45f109762cea01ae38974cf55.jpg"
    },
    {
        id: 25,
        name: "Storm",
        price: 850,
        code: "MAR-025",
        img: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/638-storm.jpg"
    },
    {
        id: 26,
        name: "Cyclops",
        price: 750,
        code: "MAR-026",
        img: "https://i.pinimg.com/736x/70/86/70/708670956b3714db3055e810a5234658.jpg"
    },
    {
        id: 27,
        name: "Jean Grey",
        price: 899,
        code: "MAR-027",
        img: "https://i.pinimg.com/736x/e8/c9/d4/e8c9d432e99b00f557de9c6b024a60d8.jpg"
    },
    {
        id: 28,
        name: "Daredevil",
        price: 799,
        code: "MAR-028",
        img: "https://i.pinimg.com/736x/3f/cf/02/3fcf0228e0531d5adde6d9dc89905d43.jpg"
    },
    {
        id: 29,
        name: "Luke Cage",
        price: 750,
        code: "MAR-029",
        img: "https://i.pinimg.com/736x/35/29/f5/3529f573ddb3adfa0b56d1430e02d46b.jpg"
    },
    {
        id: 30,
        name: "Iron Fist",
        price: 750,
        code: "MAR-030",
        img: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/345-iron-fist.jpg"
    }
];

export default products;
