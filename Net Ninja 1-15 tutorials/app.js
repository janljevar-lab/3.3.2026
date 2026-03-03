const app= Vue.createApp({
    data() {
        return{
            showbooks:true,
           books:[
            {title:"Knjiga1", author:"autor1", img: './slike/1.jpg', isFav: false},
            {title:"Knjiga2", author:"autor2", img: './slike/2.jpg', isFav: false},
            {title:"Knjiga3", author:"autor3", img: './slike/3.jpg', isFav: false},
           ],
            age: 40,
            x:0,
            y:0,
            url: 'https://pohansir.si/',
        }
    },
    methods: {
        toggleShowBooks() {
            this.showbooks=!this.showbooks
        }
        ,
        changeTitle(title) {
            //this.title= "ime druge knjige"
            this.title = title
        }
        ,
        handleEvent(e, data) {
            console.log(e, e.type)
            if (data) {
                console.log(data)
            }
        },
        handleMouseEvent(e) {
            this.x = e.offsetX
            this.y = e.offsetY
        },
        toggleFav(book) {
        book.isFav = !book.isFav;
    },
    }
})

app.mount("#app")