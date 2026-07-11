export class ToDo{
    constructor(
        public id: number,
        public title: string,
        public description: string,
        public targetDate: Date,
        public done: boolean
    ){}
}