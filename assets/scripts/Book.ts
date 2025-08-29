export class Book {
    constructor(
        public title: string,
        public author: string,
        public targetGroup: string,
        public publishYear: number,
        public category: string,
        public id?: number
    ) { }
}
