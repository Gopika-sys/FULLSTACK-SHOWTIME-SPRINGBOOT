export const dateFormat = (date) => {
    return new Date(date).toLocaleDateString('es-ES',{
        weekday : 'short',
        month:'long',
        day:'numeric',
        hour:'numeric',
        minute:'numeric'

    })
}
export default dateFormat;