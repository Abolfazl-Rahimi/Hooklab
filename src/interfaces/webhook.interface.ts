export interface CreateWebhookRequest{
    endpointId : string,
    method: string,
    headers: object,
    query: object,
    body: string
}