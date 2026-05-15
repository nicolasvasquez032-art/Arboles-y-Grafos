class Nodo:
    """
    Clase que representa un nodo individual en el árbol.
    Contiene el dato (valor) y los punteros a sus hijos izquierdo y derecho.
    """
    def __init__(self, valor):
        self.valor = valor
        self.izquierda = None # Hijo izquierdo
        self.derecha = None   # Hijo derecho

class ArbolBinario:
    """
    Clase que representa la estructura del Árbol Binario de Búsqueda (BST).
    """
    def __init__(self):
        self.raiz = None # El árbol comienza vacío, sin raíz

    # ==========================================
    # MÉTODO DE INSERCIÓN (CREAR EL ÁRBOL)
    # ==========================================
    def insertar(self, valor):
        """Inserta un nuevo valor en el árbol respetando las reglas del BST."""
        if self.raiz is None:
            self.raiz = Nodo(valor)
        else:
            self._insertar_recursivo(valor, self.raiz)

    def _insertar_recursivo(self, valor, nodo_actual):
        if valor < nodo_actual.valor:
            if nodo_actual.izquierda is None:
                nodo_actual.izquierda = Nodo(valor)
            else:
                self._insertar_recursivo(valor, nodo_actual.izquierda)
        elif valor > nodo_actual.valor:
            if nodo_actual.derecha is None:
                nodo_actual.derecha = Nodo(valor)
            else:
                self._insertar_recursivo(valor, nodo_actual.derecha)
        else:
            print(f"El valor {valor} ya existe en el árbol.")

    # ==========================================
    # MÉTODOS DE RECORRIDO (USOS DEL ÁRBOL)
    # ==========================================
    def inorden(self, nodo):
        """Recorrido Inorden: Izquierda -> Raíz -> Derecha. (Obtiene los datos ordenados)"""
        if nodo is not None:
            self.inorden(nodo.izquierda)
            print(nodo.valor, end=" -> ")
            self.inorden(nodo.derecha)
            
    def preorden(self, nodo):
        """Recorrido Preorden: Raíz -> Izquierda -> Derecha. (Útil para copiar el árbol)"""
        if nodo is not None:
            print(nodo.valor, end=" -> ")
            self.preorden(nodo.izquierda)
            self.preorden(nodo.derecha)

    def postorden(self, nodo):
        """Recorrido Postorden: Izquierda -> Derecha -> Raíz. (Útil para borrar el árbol)"""
        if nodo is not None:
            self.postorden(nodo.izquierda)
            self.postorden(nodo.derecha)
            print(nodo.valor, end=" -> ")

    # ==========================================
    # MÉTODO DE BÚSQUEDA (CARACTERÍSTICAS)
    # ==========================================
    def buscar(self, valor):
        """Busca un valor específico dentro del árbol."""
        return self._buscar_recursivo(valor, self.raiz)

    def _buscar_recursivo(self, valor, nodo_actual):
        if nodo_actual is None:
            return False # No se encontró
        if nodo_actual.valor == valor:
            return True  # ¡Encontrado!
        elif valor < nodo_actual.valor:
            return self._buscar_recursivo(valor, nodo_actual.izquierda) # Buscar en la rama izquierda
        else:
            return self._buscar_recursivo(valor, nodo_actual.derecha)   # Buscar en la rama derecha

# ==========================================
# SECCIÓN DE EJEMPLOS PARA EL VIDEO
# ==========================================
if __name__ == "__main__":
    print("="*50)
    print("🌳 DEMOSTRACIÓN: ÁRBOL BINARIO DE BÚSQUEDA 🌳")
    print("="*50)
    
    mi_arbol = ArbolBinario()
    
    # 1. CONSTRUCCIÓN DEL ÁRBOL (Ejemplo de uso)
    # Insertaremos los valores: 50, 30, 20, 40, 70, 60, 80
    #        50
    #      /    \
    #    30      70
    #   /  \    /  \
    # 20   40  60   80
    
    valores_a_insertar = [50, 30, 20, 40, 70, 60, 80]
    print(f"\n1️⃣ INSERTANDO VALORES: {valores_a_insertar}")
    for valor in valores_a_insertar:
        mi_arbol.insertar(valor)
        
    # 2. RECORRIDOS DEL ÁRBOL (Características de organización)
    print("\n2️⃣ RECORRIDOS (Formas de visitar los nodos):")
    
    print("\n   🔸 INORDEN (Izquierda - Raíz - Derecha):")
    print("   Uso: Muestra los elementos ordenados de menor a mayor.")
    print("   Resultado: ", end="")
    mi_arbol.inorden(mi_arbol.raiz)
    print("FIN")

    print("\n   🔸 PREORDEN (Raíz - Izquierda - Derecha):")
    print("   Uso: Ideal para hacer una copia exacta del árbol.")
    print("   Resultado: ", end="")
    mi_arbol.preorden(mi_arbol.raiz)
    print("FIN")

    print("\n   🔸 POSTORDEN (Izquierda - Derecha - Raíz):")
    print("   Uso: Ideal para eliminar el árbol (hojas primero, luego raíz).")
    print("   Resultado: ", end="")
    mi_arbol.postorden(mi_arbol.raiz)
    print("FIN")

    # 3. BÚSQUEDA DE ELEMENTOS (Eficiencia)
    print("\n3️⃣ BÚSQUEDA DE ELEMENTOS (Búsqueda binaria rápida):")
    
    numero_a_buscar = 60
    print(f"   Buscando el número {numero_a_buscar}...")
    if mi_arbol.buscar(numero_a_buscar):
        print(f"   ✅ ¡El {numero_a_buscar} ESTÁ en el árbol!")
    else:
        print(f"   ❌ El {numero_a_buscar} NO está en el árbol.")
        
    numero_falso = 99
    print(f"\n   Buscando el número {numero_falso}...")
    if mi_arbol.buscar(numero_falso):
        print(f"   ✅ ¡El {numero_falso} ESTÁ en el árbol!")
    else:
        print(f"   ❌ El {numero_falso} NO está en el árbol.")
        
    print("\n" + "="*50)
