# Contributing to NeuralBase

Thank you for your interest in contributing to NeuralBase! This document provides guidelines and instructions for contributing.

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in Issues
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - System information (OS, Python version, Node version)
   - Screenshots if applicable

### Suggesting Features

1. Check existing feature requests
2. Create a new issue with:
   - Clear use case
   - Proposed solution
   - Alternative solutions considered
   - Mockups or examples if applicable

### Code Contributions

#### Setup Development Environment

```bash
# Fork and clone the repository
git clone https://github.com/yourusername/ai-knowledge-base.git
cd ai-knowledge-base

# Create a branch
git checkout -b feature/your-feature-name

# Setup backend
cd backend
pip install -r requirements.txt

# Setup frontend
cd ../frontend
npm install
```

#### Code Style

**Python (Backend):**
- Follow PEP 8
- Use type hints
- Add docstrings for functions
- Maximum line length: 100 characters

```python
def process_document(file_path: str, doc_type: str) -> Dict[str, Any]:
    """
    Process and ingest a document into the knowledge base.
    
    Args:
        file_path: Path to the document file
        doc_type: Type of document (docs, changelog, faq)
    
    Returns:
        Dictionary containing ingestion results
    """
    pass
```

**JavaScript (Frontend):**
- Use ES6+ features
- Functional components with hooks
- PropTypes or TypeScript for type checking
- Meaningful variable names

```javascript
const DocumentCard = ({ document, onDelete }) => {
  // Component implementation
}
```

#### Testing

**Backend Tests:**
```bash
cd backend
pytest tests/
```

**Frontend Tests:**
```bash
cd frontend
npm test
```

#### Commit Messages

Follow conventional commits:

```
feat: add support for markdown files
fix: resolve CORS issue in production
docs: update installation instructions
style: format code with black
refactor: simplify chunking logic
test: add tests for query endpoint
chore: update dependencies
```

#### Pull Request Process

1. Update documentation if needed
2. Add tests for new features
3. Ensure all tests pass
4. Update CHANGELOG.md
5. Create pull request with:
   - Clear title and description
   - Link to related issues
   - Screenshots for UI changes
   - Test results

### Development Guidelines

#### Backend Development

**Adding New Endpoints:**

```python
@app.post("/new-endpoint")
async def new_endpoint(request: RequestModel):
    """
    Endpoint description.
    """
    try:
        # Implementation
        return {"status": "success"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
```

**Adding New Features:**
1. Update `ingest.py` or `query.py`
2. Add corresponding endpoint in `main.py`
3. Update API documentation
4. Add tests

#### Frontend Development

**Adding New Components:**

```javascript
// src/components/NewComponent.jsx
import React from 'react'

const NewComponent = ({ prop1, prop2 }) => {
  return (
    <div className="component-container">
      {/* Component JSX */}
    </div>
  )
}

export default NewComponent
```

**Styling Guidelines:**
- Use Tailwind utility classes
- Follow existing color scheme
- Ensure responsive design
- Test on multiple screen sizes

### Project Structure

```
ai-knowledge-base/
├── backend/
│   ├── main.py          # API endpoints
│   ├── ingest.py        # Document processing
│   ├── query.py         # Query engine
│   └── tests/           # Backend tests
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── App.jsx      # Main app
│   │   └── index.css    # Styles
│   └── tests/           # Frontend tests
└── docs/                # Documentation
```

### Areas for Contribution

#### High Priority
- [ ] Add support for more file formats (DOCX, HTML)
- [ ] Implement user authentication
- [ ] Add conversation history
- [ ] Improve error handling
- [ ] Add comprehensive tests

#### Medium Priority
- [ ] Multi-language support
- [ ] Advanced filtering options
- [ ] Analytics dashboard
- [ ] Export functionality
- [ ] Batch document upload

#### Low Priority
- [ ] Dark mode
- [ ] Keyboard shortcuts
- [ ] Custom themes
- [ ] Mobile app
- [ ] Browser extension

### Getting Help

- Join our Discord: [link]
- Check documentation: README.md
- Ask in Discussions
- Email: support@neuralbase.io

### Code Review Process

1. Automated checks run on PR
2. Maintainer reviews code
3. Feedback addressed
4. Approved and merged
5. Deployed to production

### Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Invited to contributor meetings

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to NeuralBase! 🎉
