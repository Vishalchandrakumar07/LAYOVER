export function ClientsSection() {
  const clients = ["TechCorp", "Creative Solutions", "InnovateX", "ShopSmart", "DataFlow", "CloudSync"]

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Trusted by Leading Companies</h2>
          <p className="text-gray-600">We're proud to work with innovative companies across various industries.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {clients.map((client, index) => (
            <div key={index} className="text-center">
              <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-md hover:shadow-lg transition-shadow">
                <p className="font-semibold text-gray-900">{client}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
