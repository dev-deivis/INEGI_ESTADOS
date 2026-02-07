export default function LoadingSpinner() {
    return (
        <div className="flex items-center justify-center text-purple-600">
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-purple-600 border-t-transparent mr-2"></div>
            <span className="text-sm">Cargando...</span>
        </div>
    );
}
