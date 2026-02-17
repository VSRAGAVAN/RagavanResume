import eight from '../assets/svg/projects/eight.svg'
import five from '../assets/svg/projects/five.svg'
import four from '../assets/svg/projects/four.svg'
import one from '../assets/svg/projects/one.svg'
import seven from '../assets/svg/projects/seven.svg'
import six from '../assets/svg/projects/six.svg'
import three from '../assets/svg/projects/three.svg'
import two from '../assets/svg/projects/two.svg'


export const projectsData = [
    {
        id: 1,
        projectName: 'Reflex Marmaa',
        projectDesc: 'Therapist Booking Platform with real-time booking, chat using Socket.io, and Razorpay integration with dual OTP verification.',
        tags: ['React', 'Socket.io', 'Razorpay'],
        code: '',
        demo: '',
        links: [
            { label: 'Android', url: 'https://play.google.com/store/apps/details?id=com.marma_aab&hl=en_IN' },
            { label: 'iOS', url: 'https://apps.apple.com/in/app/reflex-marma/id6751634747' },
            { label: 'Admin', url: 'https://admin.reflexmarma.com/' },
            { label: 'Web', url: 'https://reflexmarma.com/' }
        ],
        image: one
    },
    {
        id: 2,
        projectName: 'Facepos',
        projectDesc: 'Intelligent Payment System with facial recognition login and QR-based peer-to-peer wallet transactions.',
        tags: ['React Native', 'Redux', 'AWS'],
        code: '',
        demo: '',
        links: [
            { label: 'Android', url: 'https://play.google.com/store/apps/details?id=com.salesfacepos.facepos&hl=en_IN' },
            { label: 'iOS', url: 'https://apps.apple.com/in/app/facepos/id6504408425' }
        ],
        image: two
    },
    {
        id: 3,
        projectName: 'Vizhil',
        projectDesc: 'Multi-Service Super App for E-commerce, Food, and Services with role-based access & wallet transactions.',
        tags: ['React', 'Wallet', 'E-commerce'],
        code: '',
        demo: '',
        links: [
            { label: 'Android', url: 'https://play.google.com/store/apps/details?id=com.vizhil.userapp&hl=en_IN' },
            { label: 'iOS', url: 'https://apps.apple.com/in/app/vizhil/id6742311060' }
        ],
        image: three
    },
    {
        id: 4,
        projectName: 'Lobsmartcard',
        projectDesc: 'Smart Card Application for seamless transactions and user management.',
        tags: ['Android', 'Smart Card'],
        code: '',
        demo: '',
        links: [
            { label: 'Android', url: 'https://play.google.com/store/apps/details?id=com.lobsmartcardnew.lobs&hl=en_IN' }
        ],
        image: four
    },
    {
        id: 5,
        projectName: 'SpringWay Hub',
        projectDesc: 'A comprehensive e-commerce and community platform (Virtual Mall) built with a focus on multi-level networking, incentivized purchases, and user management.',
        tags: ['React', 'Redux', 'Material UI', 'Socket.io'],
        code: '',
        demo: '',
        links: [
            { label: 'Web', url: 'https://springwayhub.com/' },
            { label: 'Admin', url: 'https://admin.springwayhub.com/' }
        ],
        image: five
    },
    {
        id: 6,
        projectName: '5AAB',
        projectDesc: 'On-Demand Porter App with real-time booking, live location tracking, and Google Maps integration.',
        tags: ['React Native', 'Google Maps', 'Tracking'],
        code: '',
        demo: '',
        links: [
            { label: 'Android', url: 'https://play.google.com/store/apps/details?id=aab.laabam.app&hl=en_IN' },
            { label: 'iOS', url: 'https://apps.apple.com/in/app/5aabtransport/id6478808096' }
        ],
        image: six
    },
]


// Do not remove any fields.
// Leave it blank instead as shown below

/* 
{
    id: 1,
    projectName: 'Car Pooling System',
    projectDesc: '',
    tags: ['Flutter', 'React'],
    code: '',
    demo: '',
    image: ''
}, 
*/