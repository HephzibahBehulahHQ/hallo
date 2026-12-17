/* ========================================
   TREE DATA - All Resources
   ======================================== */

const resourcesTreeData = {
  "id": "root",
  "name": "Resources",
  "icon": "📚",
  "description": "All learning resources and tools",
  "category": "learning",
  "children": [
    {
      "id": "programming",
      "name": "Programming & Dev",
      "icon": "💻",
      "description": "Code editors, compilers, and development tools",
      "category": "web",
      "children": []
    },
    {
      "id": "cybersecurity",
      "name": "Cybersecurity",
      "icon": "🛡️",
      "description": "Ethical hacking, penetration testing, and security learning",
      "category": "cybersecurity",
      "children": []
    },
    {
      "id": "data",
      "name": "Data & Analytics",
      "icon": "📊",
      "description": "Data science, machine learning, and analytics tools",
      "category": "data",
      "children": []
    },
    {
      "id": "electrical",
      "name": "Electrical Engineering",
      "icon": "⚡",
      "description": "Electronics, circuits, and electrical systems",
      "category": "electrical",
      "children": []
    },
    {
      "id": "aviation",
      "name": "Aviation Systems",
      "icon": "✈️",
      "description": "Aviation technology and aerospace engineering",
      "category": "aviation",
      "children": []
    },
    {
      "id": "learning",
      "name": "Learning & Education",
      "icon": "🎓",
      "description": "Free courses, eBooks, and educational platforms",
      "category": "learning",
      "children": [
        {
          "id": "pdfdrive",
          "name": "PDF Drive",
          "icon": "📕",
          "description": "Free PDF eBooks for download.",
          "url": "https://pdfdrive.com",
          "category": "learning"
        }
      ]
    },
    {
      "id": "cloud",
      "name": "Cloud & DevOps",
      "icon": "☁️",
      "description": "Cloud platforms, containers, and infrastructure",
      "category": "tools",
      "children": []
    },
    {
      "id": "networking",
      "name": "Networking",
      "icon": "🌐",
      "description": "Network engineering and infrastructure",
      "category": "tools",
      "children": []
    },
    {
      "id": "iot",
      "name": "IoT & Automation",
      "icon": "🤖",
      "description": "Internet of Things and automation platforms",
      "category": "tools",
      "children": []
    }
  ]
};

window.resourcesTreeData = resourcesTreeData;
