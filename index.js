import { v4 as uuidv4 } from 'uuid';

let books = [
    { id: uuidv4(), title: 'Book One' },
    { id: uuidv4(), title: 'Book Two' }
];

export { books }; 