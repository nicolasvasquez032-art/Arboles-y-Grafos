class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class BinarySearchTree {
    constructor() {
        this.root = null;
    }

    insert(value) {
        const newNode = new Node(value);
        if (this.root === null) {
            this.root = newNode;
        } else {
            this.insertNode(this.root, newNode);
        }
    }

    insertNode(node, newNode) {
        if (newNode.value < node.value) {
            if (node.left === null) node.left = newNode;
            else this.insertNode(node.left, newNode);
        } else if (newNode.value > node.value) {
            if (node.right === null) node.right = newNode;
            else this.insertNode(node.right, newNode);
        }
    }

    inorder(node, result = []) {
        if (node !== null) {
            this.inorder(node.left, result);
            result.push(node.value);
            this.inorder(node.right, result);
        }
        return result;
    }

    preorder(node, result = []) {
        if (node !== null) {
            result.push(node.value);
            this.preorder(node.left, result);
            this.preorder(node.right, result);
        }
        return result;
    }

    postorder(node, result = []) {
        if (node !== null) {
            this.postorder(node.left, result);
            this.postorder(node.right, result);
            result.push(node.value);
        }
        return result;
    }
}

const tree = new BinarySearchTree();
const treeContainer = document.getElementById('treeContainer');
const resultOutput = document.getElementById('resultOutput');

// Listeners
document.getElementById('insertBtn').addEventListener('click', () => {
    const val = parseInt(document.getElementById('nodeValue').value);
    if (!isNaN(val)) {
        tree.insert(val);
        document.getElementById('nodeValue').value = '';
        renderTree();
        resultOutput.innerHTML = `<span>Insertado: <b>${val}</b> en el árbol.</span>`;
    }
});

document.getElementById('clearBtn').addEventListener('click', () => {
    tree.root = null;
    renderTree();
    resultOutput.innerHTML = '<span style="color: #ef4444;">Árbol limpiado por completo.</span>';
});

document.getElementById('inorderBtn').addEventListener('click', () => {
    if(!tree.root) return resultOutput.innerHTML = 'El árbol está vacío.';
    const res = tree.inorder(tree.root);
    animateTraversal(res, 'Inorden (Izquierda-Raíz-Derecha): ');
});

document.getElementById('preorderBtn').addEventListener('click', () => {
    if(!tree.root) return resultOutput.innerHTML = 'El árbol está vacío.';
    const res = tree.preorder(tree.root);
    animateTraversal(res, 'Preorden (Raíz-Izquierda-Derecha): ');
});

document.getElementById('postorderBtn').addEventListener('click', () => {
    if(!tree.root) return resultOutput.innerHTML = 'El árbol está vacío.';
    const res = tree.postorder(tree.root);
    animateTraversal(res, 'Postorden (Izquierda-Derecha-Raíz): ');
});

document.getElementById('searchBtn').addEventListener('click', () => {
    const val = parseInt(document.getElementById('searchValue').value);
    if (!isNaN(val)) {
        searchAndHighlight(tree.root, val);
    }
});

// Render logic
function createNodeElement(node) {
    if (!node) return null;

    const wrapper = document.createElement('div');
    wrapper.className = 'node-wrapper';

    const circle = document.createElement('div');
    circle.className = 'node';
    circle.id = `node-${node.value}`;
    circle.innerText = node.value;
    wrapper.appendChild(circle);

    if (node.left || node.right) {
        // Space below circle for lines
        wrapper.style.paddingBottom = '40px'; 
        
        const childrenDiv = document.createElement('div');
        childrenDiv.className = 'children';
        childrenDiv.style.display = 'flex';
        childrenDiv.style.position = 'absolute';
        childrenDiv.style.top = '85px'; // 45px circle + 40px line space

        let leftWrapper, rightWrapper;

        if (node.left) {
            leftWrapper = createNodeElement(node.left);
            leftWrapper.style.marginRight = '10px';
            childrenDiv.appendChild(leftWrapper);
        } else {
            const empty = document.createElement('div');
            empty.style.width = '45px';
            empty.style.marginRight = '10px';
            childrenDiv.appendChild(empty);
        }

        if (node.right) {
            rightWrapper = createNodeElement(node.right);
            rightWrapper.style.marginLeft = '10px';
            childrenDiv.appendChild(rightWrapper);
        } else {
             const empty = document.createElement('div');
             empty.style.width = '45px';
             empty.style.marginLeft = '10px';
             childrenDiv.appendChild(empty);
        }

        wrapper.appendChild(childrenDiv);

        // Draw Lines after elements are in DOM
        setTimeout(() => {
            const wRect = wrapper.getBoundingClientRect();
            const cRect = circle.getBoundingClientRect();
            
            const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            svg.classList.add('lines');
            // Allow svg to overflow so lines don't get cut off
            svg.style.overflow = 'visible';
            
            const startX = cRect.width / 2;
            const startY = 0;

            if (node.left && leftWrapper) {
                const lRect = leftWrapper.querySelector('.node').getBoundingClientRect();
                const endX = (lRect.left - cRect.left) + (lRect.width / 2);
                const endY = 40;
                
                const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                line.setAttribute('x1', startX);
                line.setAttribute('y1', startY);
                line.setAttribute('x2', endX);
                line.setAttribute('y2', endY);
                line.setAttribute('stroke', 'rgba(255, 255, 255, 0.2)');
                line.setAttribute('stroke-width', '2');
                svg.appendChild(line);
            }

            if (node.right && rightWrapper) {
                const rRect = rightWrapper.querySelector('.node').getBoundingClientRect();
                const endX = (rRect.left - cRect.left) + (rRect.width / 2);
                const endY = 40;
                
                const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                line.setAttribute('x1', startX);
                line.setAttribute('y1', startY);
                line.setAttribute('x2', endX);
                line.setAttribute('y2', endY);
                line.setAttribute('stroke', 'rgba(255, 255, 255, 0.2)');
                line.setAttribute('stroke-width', '2');
                svg.appendChild(line);
            }

            wrapper.appendChild(svg);
        }, 10);
    }

    return wrapper;
}

function renderTree() {
    treeContainer.innerHTML = '';
    if (tree.root) {
        // Adjust the root margin to ensure it centers nicely
        const rootElement = createNodeElement(tree.root);
        rootElement.style.marginTop = '20px';
        treeContainer.appendChild(rootElement);
    }
}

async function animateTraversal(arr, prefix) {
    document.querySelectorAll('.node').forEach(n => {
        n.classList.remove('highlight', 'found');
    });
    
    resultOutput.innerHTML = `<span style="color: white; margin-right: 10px;">${prefix}</span>`;
    
    for (let i = 0; i < arr.length; i++) {
        const val = arr[i];
        const nodeEl = document.getElementById(`node-${val}`);
        
        if (nodeEl) {
            nodeEl.classList.add('highlight');
            resultOutput.innerHTML += `<span>${val} ➔ </span>`;
            
            await new Promise(r => setTimeout(r, 600));
            nodeEl.classList.remove('highlight');
        }
    }
    resultOutput.innerHTML += `<span style="color: var(--accent-purple);">FIN</span>`;
}

async function searchAndHighlight(node, value) {
    document.querySelectorAll('.node').forEach(n => {
        n.classList.remove('highlight', 'found');
    });

    resultOutput.innerHTML = `<span style="color: white;">Buscando nodo <b style="color: var(--accent-blue);">${value}</b>...</span>`;
    let current = node;
    let found = false;

    while (current) {
        const nodeEl = document.getElementById(`node-${current.value}`);
        if (nodeEl) nodeEl.classList.add('highlight');
        
        await new Promise(r => setTimeout(r, 800));
        
        if (nodeEl) nodeEl.classList.remove('highlight');

        if (value === current.value) {
            if (nodeEl) nodeEl.classList.add('found');
            resultOutput.innerHTML = `<span style="color: #34d399">¡Éxito! El nodo ${value} se ha encontrado en el árbol.</span>`;
            found = true;
            break;
        } else if (value < current.value) {
            current = current.left;
        } else {
            current = current.right;
        }
    }

    if (!found) {
        resultOutput.innerHTML = `<span style="color: #ef4444">Error: El nodo ${value} no existe en el árbol.</span>`;
    }
}

// Inicializar con algunos valores para que no esté vacío al abrir
const valoresIniciales = [50, 30, 20, 40, 70, 60, 80];
valoresIniciales.forEach(v => tree.insert(v));
renderTree();
