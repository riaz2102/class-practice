export default function BlogPage() {
  const blogs = [
    {
      id: 1,
      title: " let's play a football match ??",
      category: "khela",
      content:
        "Football continues to evolve with faster gameplay, advanced analytics, and smarter coaching strategies. Modern players rely heavily on data-driven performance and tactical flexibility.",
      date: "October 10, 2025",
    },
    {
      id: 2,
      title: "Onekdin cricket kheli na",
      category: "khela",
      content:
        "“onk din  dhore cricket kheli na, bat-ball dhorar feeling ta mone nei.",
      date: "October 12, 2025",
    },
    {
      id: 3,
      title: "Winter is commimg",
      category: "Winter ",
      content:
        "Winter comes with light fog and chilly winds. In the morning, dew on the grass makes everything sparkle like gold.",
        date: "October 12, 2025",
    },
    {
      id: 4,
      title: "The Art of Badminton Strategy",
      category: "Sports",
      content:
        "Badminton is not just about reflexes — it’s about rhythm, patience, and psychological edge. Every rally is a mental battle disguised as a physical challenge.",
      date: "October 8, 2025",
    },
    {
      id: 5,
      title: "The Rise of Artificial Intelligence",
      category: "Technology",
      content:
        "AI is redefining industries across the world — from education to healthcare. Developers are now integrating AI tools into daily workflows to make life simpler and smarter.",
      date: "October 7, 2025",
    },
    {
      id: 6,
      title: "Balancing Work and Life in 2025",
      category: "Lifestyle",
      content:
        "Remote work has given people more flexibility, but it also blurred boundaries between home and office. The key to a happy life is learning when to unplug and recharge.",
      date: "October 6, 2025",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-6">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold mb-2">only kheladula ar winter niye kotha hobe</h1>
        <p className="text-gray-600 py-2">
          onek din dhore kono khela dula korte parchi na ar khejur er rosh khaoya hoy na  onk din hoye gelo. sathe rate badminton o khelte parchi na ...
        </p>
      </div>

     
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300"
          >
            <p className="text-sm text-blue-600 font-medium mb-2">
              {blog.category}
            </p>
            <h2 className="text-2xl font-semibold mb-3">{blog.title}</h2>
            <p className="text-gray-700 mb-4">{blog.content}</p>
            <p className="text-gray-500 text-sm">{blog.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
