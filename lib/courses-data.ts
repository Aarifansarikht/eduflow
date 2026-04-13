export interface Lesson {
  title: string;
  duration: string;
  isPreview?: boolean;
}

export interface Section {
  title: string;
  duration: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  category: string;
  image: string;
  instructor: string;
  instructorImage: string;
  rating: number;
  reviews: string;
  duration: string;
  lessons: number;
  price: string;
  oldPrice: string;
  bestseller: boolean;
  description: string;
  curriculum: Section[];
  requirements: string[];
}

export const courses: Course[] = [
  {
    id: 'c-programming',
    title: 'C Programming For Beginners - Master the C Language',
    category: 'Development',
    image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=800&auto=format&fit=crop',
    instructor: 'Tim Buchalka',
    instructorImage: 'https://i.pravatar.cc/150?u=tim',
    rating: 4.6,
    reviews: '25,430',
    duration: '22.5 total hours',
    lessons: 150,
    price: '$19.99',
    oldPrice: '$84.99',
    bestseller: true,
    description: 'Master the C programming language from scratch. Learn pointers, memory management, and data structures.',
    requirements: [
      'No prior programming experience required',
      'A computer (Windows, Mac, or Linux)',
      'A desire to learn the foundation of modern programming'
    ],
    curriculum: [
      { 
        title: 'Introduction to C', 
        duration: '15m',
        lessons: [
          { title: 'Course Overview', duration: '02:30', isPreview: true },
          { title: 'What is C?', duration: '05:45', isPreview: true },
          { title: 'Setting up the Environment', duration: '07:15' }
        ]
      },
      { 
        title: 'Variables and Data Types', 
        duration: '45m',
        lessons: [
          { title: 'Integer Types', duration: '12:00' },
          { title: 'Floating Point Numbers', duration: '15:30' },
          { title: 'Characters and Strings', duration: '18:15' }
        ]
      },
      { 
        title: 'Control Flow', 
        duration: '1h 20m',
        lessons: [
          { title: 'If Statements', duration: '20:00' },
          { title: 'Switch Case', duration: '15:00' },
          { title: 'For and While Loops', duration: '45:00' }
        ]
      },
      { 
        title: 'Functions', 
        duration: '1h 10m',
        lessons: [
          { title: 'Defining Functions', duration: '25:00' },
          { title: 'Scope and Lifetime', duration: '20:00' },
          { title: 'Recursion', duration: '25:00' }
        ]
      },
      { 
        title: 'Pointers Deep Dive', 
        duration: '3h 30m',
        lessons: [
          { title: 'What are Pointers?', duration: '30:00' },
          { title: 'Pointer Arithmetic', duration: '45:00' },
          { title: 'Dynamic Memory Allocation', duration: '2h 15m' }
        ]
      },
    ]
  },
  {
    id: 'cpp-programming',
    title: 'Beginning C++ Programming - From Beginner to Beyond',
    category: 'Development',
    image: 'https://images.unsplash.com/photo-1629904853716-f0bc54eea481?q=80&w=800&auto=format&fit=crop',
    instructor: 'Dr. Frank Mitropoulos',
    instructorImage: 'https://i.pravatar.cc/150?u=frank',
    rating: 4.7,
    reviews: '38,120',
    duration: '46 total hours',
    lessons: 305,
    price: '$24.99',
    oldPrice: '$94.99',
    bestseller: true,
    description: 'Obtain Modern C++ Object-Oriented Programming (OOP) and STL skills needed for game, system, and application development.',
    requirements: [
      'Basic computer literacy',
      'No prior C++ knowledge needed',
      'Willingness to learn complex concepts'
    ],
    curriculum: [
      { 
        title: 'C++ Basics', 
        duration: '2h',
        lessons: [
          { title: 'History of C++', duration: '15:00', isPreview: true },
          { title: 'First C++ Program', duration: '30:00', isPreview: true },
          { title: 'Input and Output', duration: '1h 15m' }
        ]
      },
      { 
        title: 'Object Oriented Programming', 
        duration: '5h',
        lessons: [
          { title: 'Classes and Objects', duration: '1h 30m' },
          { title: 'Inheritance', duration: '1h 45m' },
          { title: 'Polymorphism', duration: '1h 45m' }
        ]
      },
      { 
        title: 'Standard Template Library (STL)', 
        duration: '4h',
        lessons: [
          { title: 'Vectors and Lists', duration: '1h 30m' },
          { title: 'Maps and Sets', duration: '1h 15m' },
          { title: 'Algorithms', duration: '1h 15m' }
        ]
      },
      { 
        title: 'Exception Handling', 
        duration: '1h 30m',
        lessons: [
          { title: 'Try-Catch Blocks', duration: '45:00' },
          { title: 'Custom Exceptions', duration: '45:00' }
        ]
      },
    ]
  },
  {
    id: 'java-programming',
    title: 'Java Programming Masterclass, Updated for Java 17',
    category: 'Development',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop',
    instructor: 'Tim Buchalka',
    instructorImage: 'https://i.pravatar.cc/150?u=tim2',
    rating: 4.8,
    reviews: '150,200',
    duration: '80 total hours',
    lessons: 520,
    price: '$29.99',
    oldPrice: '$129.99',
    bestseller: true,
    description: 'Learn Java In This Course And Become a Computer Programmer. Java Is One Of The Most In-Demand Programming Languages.',
    requirements: [
      'A computer with internet access',
      'No prior Java experience required',
      'Commitment to practice coding'
    ],
    curriculum: [
      { 
        title: 'Java Fundamentals', 
        duration: '10h',
        lessons: [
          { title: 'JVM, JRE, and JDK', duration: '45:00', isPreview: true },
          { title: 'Hello World in Java', duration: '1h', isPreview: true },
          { title: 'Primitive Data Types', duration: '8h 15m' }
        ]
      },
      { 
        title: 'OOP Part 1 - Inheritance', 
        duration: '8h',
        lessons: [
          { title: 'Classes and Constructors', duration: '3h' },
          { title: 'Method Overloading', duration: '2h' },
          { title: 'Inheritance Explained', duration: '3h' }
        ]
      },
      { 
        title: 'OOP Part 2 - Composition, Encapsulation, and Polymorphism', 
        duration: '7h',
        lessons: [
          { title: 'Composition', duration: '2h 30m' },
          { title: 'Encapsulation', duration: '2h' },
          { title: 'Polymorphism', duration: '2h 30m' }
        ]
      },
      { 
        title: 'Java Collections', 
        duration: '12h',
        lessons: [
          { title: 'List Interface', duration: '4h' },
          { title: 'Set Interface', duration: '3h' },
          { title: 'Map Interface', duration: '5h' }
        ]
      },
    ]
  },
  {
    id: 'python-programming',
    title: '100 Days of Code: The Complete Python Pro Bootcamp',
    category: 'Development',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop',
    instructor: 'Dr. Angela Yu',
    instructorImage: 'https://i.pravatar.cc/150?u=angela',
    rating: 4.9,
    reviews: '250,000',
    duration: '64 total hours',
    lessons: 620,
    price: '$14.99',
    oldPrice: '$89.99',
    bestseller: true,
    description: 'Master Python by building 100 projects in 100 days. Learn data science, automation, games, and web development.',
    requirements: [
      'No programming experience needed',
      'A computer with internet',
      'Passion for building things'
    ],
    curriculum: [
      { 
        title: 'Day 1 - Working with Variables', 
        duration: '1h',
        lessons: [
          { title: 'Printing to the Console', duration: '15:00', isPreview: true },
          { title: 'String Manipulation', duration: '20:00', isPreview: true },
          { title: 'Variable Naming', duration: '25:00' }
        ]
      },
      { 
        title: 'Day 2 - Data Types and String Manipulation', 
        duration: '1h 30m',
        lessons: [
          { title: 'Number Manipulation', duration: '30:00' },
          { title: 'F-Strings', duration: '30:00' },
          { title: 'The Tip Calculator Project', duration: '30:00' }
        ]
      },
      { 
        title: 'Day 15 - Local Development Environment Setup', 
        duration: '2h',
        lessons: [
          { title: 'Installing PyCharm', duration: '45:00' },
          { title: 'Setting up the Coffee Machine Project', duration: '1h 15m' }
        ]
      },
      { 
        title: 'Day 45 - Web Scraping with Beautiful Soup', 
        duration: '3h',
        lessons: [
          { title: 'Parsing HTML', duration: '1h' },
          { title: 'Scraping a Live Website', duration: '2h' }
        ]
      },
    ]
  },
  {
    id: 'javascript-programming',
    title: 'The Complete JavaScript Course 2024: From Zero to Expert!',
    category: 'Development',
    image: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?q=80&w=800&auto=format&fit=crop',
    instructor: 'Jonas Schmedtmann',
    instructorImage: 'https://i.pravatar.cc/150?u=jonas',
    rating: 4.8,
    reviews: '185,000',
    duration: '69 total hours',
    lessons: 320,
    price: '$19.99',
    oldPrice: '$99.99',
    bestseller: true,
    description: 'The modern JavaScript course for everyone! Master JavaScript with projects, challenges and theory. Many courses in one!',
    requirements: [
      'No coding experience is necessary',
      'Basic computer skills',
      'Any computer will work'
    ],
    curriculum: [
      { 
        title: 'JavaScript Fundamentals Part 1', 
        duration: '5h',
        lessons: [
          { title: 'Hello World!', duration: '15:00', isPreview: true },
          { title: 'Values and Variables', duration: '45:00', isPreview: true },
          { title: 'Data Types', duration: '4h' }
        ]
      },
      { 
        title: 'JavaScript Fundamentals Part 2', 
        duration: '6h',
        lessons: [
          { title: 'Activating Strict Mode', duration: '30:00' },
          { title: 'Functions', duration: '2h 30m' },
          { title: 'Arrays', duration: '3h' }
        ]
      },
      { 
        title: 'Developer Skills & Editor Setup', 
        duration: '2h',
        lessons: [
          { title: 'Setting up VS Code', duration: '1h' },
          { title: 'Prettier and VS Code Config', duration: '1h' }
        ]
      },
      { 
        title: 'DOM and Events Fundamentals', 
        duration: '4h',
        lessons: [
          { title: 'What is the DOM?', duration: '1h' },
          { title: 'Selecting and Manipulating Elements', duration: '3h' }
        ]
      },
    ]
  },
  {
    id: 'rust-programming',
    title: 'The Rust Programming Language: The Complete Guide',
    category: 'Development',
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=800&auto=format&fit=crop',
    instructor: 'Maximilian Schwarzmüller',
    instructorImage: 'https://i.pravatar.cc/150?u=max',
    rating: 4.7,
    reviews: '12,000',
    duration: '20 total hours',
    lessons: 180,
    price: '$15.99',
    oldPrice: '$79.99',
    bestseller: false,
    description: 'Learn Rust from scratch! Master the language that is consistently voted the most loved by developers.',
    requirements: [
      'Basic programming knowledge is helpful',
      'A computer with Rust installed',
      'Interest in systems programming'
    ],
    curriculum: [
      { 
        title: 'Getting Started', 
        duration: '1h',
        lessons: [
          { title: 'What is Rust?', duration: '15:00', isPreview: true },
          { title: 'Installing Rust', duration: '45:00', isPreview: true }
        ]
      },
      { 
        title: 'Ownership and Borrowing', 
        duration: '3h',
        lessons: [
          { title: 'The Stack and the Heap', duration: '1h' },
          { title: 'Ownership Rules', duration: '1h' },
          { title: 'References and Borrowing', duration: '1h' }
        ]
      },
      { 
        title: 'Structs and Enums', 
        duration: '2h',
        lessons: [
          { title: 'Defining Structs', duration: '1h' },
          { title: 'Enums and Pattern Matching', duration: '1h' }
        ]
      },
      { 
        title: 'Error Handling', 
        duration: '2h',
        lessons: [
          { title: 'Unrecoverable Errors with panic!', duration: '1h' },
          { title: 'Recoverable Errors with Result', duration: '1h' }
        ]
      },
    ]
  }
];
