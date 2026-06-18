/**
 * Checks if two graphs are isomorphic.
 * Graphs are represented as adjacency lists.
 *
 * @param {Object} graph1 - First graph, e.g., { 'A': ['B', 'C'], 'B': ['A'], 'C': ['A'] }
 * @param {Object} graph2 - Second graph, e.g., { '1': ['2', '3'], '2': ['1'], '3': ['1'] }
 * @returns {boolean|Object} Returns the mapping if isomorphic, otherwise false.
 */
function areIsomorphic(graph1, graph2) {
    const nodes1 = Object.keys(graph1);
    const nodes2 = Object.keys(graph2);

    if (nodes1.length !== nodes2.length) {
        return false;
    }

    const n = nodes1.length;
    if (n === 0) return {}; // Both empty

    // Convert adjacency lists to index-based adjacency matrices for easier checking
    const getMatrix = (graph, nodes) => {
        const matrix = Array.from({ length: n }, () => Array(n).fill(0));
        nodes.forEach((u, i) => {
            (graph[u] || []).forEach(v => {
                const j = nodes.indexOf(String(v));
                if (j !== -1) {
                    matrix[i][j] = 1;
                }
            });
        });
        return matrix;
    };

    const mat1 = getMatrix(graph1, nodes1);
    const mat2 = getMatrix(graph2, nodes2);

    // Degree sequences check
    const degrees1 = mat1.map(row => row.reduce((a, b) => a + b, 0)).sort((a, b) => a - b);
    const degrees2 = mat2.map(row => row.reduce((a, b) => a + b, 0)).sort((a, b) => a - b);
    for (let i = 0; i < n; i++) {
        if (degrees1[i] !== degrees2[i]) return false;
    }

    // Try all permutations (backtracking)
    const used = new Array(n).fill(false);
    const mapping = new Array(n).fill(-1); // maps node index in graph1 to node index in graph2

    function backtrack(u) {
        if (u === n) return true; // All nodes mapped

        for (let v = 0; v < n; v++) {
            if (!used[v]) {
                // Check if mapping u to v is valid so far
                let valid = true;
                for (let i = 0; i < u; i++) {
                    // Check edges between u and previously mapped nodes (i)
                    if (mat1[u][i] !== mat2[v][mapping[i]] || mat1[i][u] !== mat2[mapping[i]][v]) {
                        valid = false;
                        break;
                    }
                }

                if (valid) {
                    mapping[u] = v;
                    used[v] = true;
                    if (backtrack(u + 1)) return true;
                    used[v] = false;
                    mapping[u] = -1;
                }
            }
        }
        return false;
    }

    if (backtrack(0)) {
        const resultMapping = {};
        for (let i = 0; i < n; i++) {
            resultMapping[nodes1[i]] = nodes2[mapping[i]];
        }
        return resultMapping;
    }

    return false;
}

// Example usage
const g1 = {
    'A': ['B', 'C'],
    'B': ['A', 'D'],
    'C': ['A', 'D'],
    'D': ['B', 'C']
};

const g2 = {
    '1': ['2', '4'],
    '2': ['1', '3'],
    '3': ['2', '4'],
    '4': ['1', '3']
};

const g3 = {
    'X': ['Y'],
    'Y': ['X', 'Z'],
    'Z': ['Y']
};

console.log('Graph 1:', g1);
console.log('Graph 2:', g2);
console.log('Are g1 and g2 isomorphic?', areIsomorphic(g1, g2)); // Should return mapping

console.log('\nGraph 1:', g1);
console.log('Graph 3:', g3);
console.log('Are g1 and g3 isomorphic?', areIsomorphic(g1, g3)); // Should return false

module.exports = { areIsomorphic };
