export type Event = {
    image: string
    title: string
    slug: string
    location: string
    date: string
    time: string
}

export const events: Event[] = [
    {
        image: '/images/event1.png',
        title: 'Tech Innovators Summit 2026',
        slug: 'tech-innovators-summit-2026',
        location: 'Kathmandu, Nepal',
        date: 'June 18, 2026',
        time: '10:00 AM',
    },
    {
        image: '/images/event2.png',
        title: 'Nepal Music Fest',
        slug: 'nepal-music-fest',
        location: 'Pokhara, Nepal',
        date: 'July 2, 2026',
        time: '6:30 PM',
    },
    {
        image: '/images/event3.png',
        title: 'Startup Networking Night',
        slug: 'startup-networking-night',
        location: 'Lalitpur, Nepal',
        date: 'June 25, 2026',
        time: '5:00 PM',
    },
    {
        image: '/images/event4.png',
        title: 'AI & Future Web Conference',
        slug: 'ai-future-web-conference',
        location: 'Bhaktapur, Nepal',
        date: 'August 12, 2026',
        time: '9:00 AM',
    },
    {
        image: '/images/event5.png',
        title: 'Himalayan Food Carnival',
        slug: 'himalayan-food-carnival',
        location: 'Chitwan, Nepal',
        date: 'September 5, 2026',
        time: '1:00 PM',
    },
]