
export default function BlogCard({
  date = "Mar 10, 2019",
  category = "Design",
  title = "Accessibility tools for designers and developers",
  description = "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tempora expedita dicta totam aspernatur doloremque. Excepturi iste iusto eos enim reprehenderit nisi, accusamus delectus nihil quis facere in modi ratione libero!",
  authorName = "Khatab wedaa",
  authorAvatar = "https://images.unsplash.com/photo-1502980426475-b83966705988?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=40&q=80",
  readMoreUrl = "#",
}) {
  return (
    <div className="max-w-2xl px-8 py-4 bg-white rounded-lg shadow-md dark:bg-gray-800">
      {/* Header Card */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-light text-gray-600 dark:text-gray-400">
          {date}
        </span>
        <button
          type="button"
          tabIndex={0}
          className="px-3 py-1 text-sm font-bold text-gray-100 transition-colors duration-300 transform bg-gray-600 rounded cursor-pointer hover:bg-gray-500 focus:outline-none"
        >
          {category}
        </button>
      </div>

      {/* Body Card */}
      <div className="mt-2">
        <a
          href={readMoreUrl}
          tabIndex={0}
          className="text-xl font-bold text-gray-700 dark:text-white hover:text-gray-600 dark:hover:text-gray-200 hover:underline"
        >
          {title}
        </a>
        <p className="mt-2 text-gray-600 dark:text-gray-300">
          {description}
        </p>
      </div>

      {/* Footer Card */}
      <div className="flex items-center justify-between mt-4">
        <a
          href={readMoreUrl}
          tabIndex={0}
          className="text-blue-600 dark:text-blue-400 hover:underline"
        >
          Read more
        </a>

        <div className="flex items-center">
          <img
            className="hidden object-cover w-10 h-10 mx-4 rounded-full sm:block"
            src={authorAvatar}
            alt={`Avatar de ${authorName}`}
          />
          <a
            href="#"
            tabIndex={0}
            className="font-bold text-gray-700 cursor-pointer dark:text-gray-200 hover:underline"
          >
            {authorName}
          </a>
        </div>
      </div>
    </div>
  );
}






