public with sharing class MyApiCalloutController {
    
    @AuraEnabled(cacheable=true)
    public static Object getApiData(){
        Http http = new Http();
        HttpRequest req = new HttpRequest();
        req.setEndpoint('https://api.publicapis.org/entries');
        req.setMethod('GET');
        
        HttpResponse res = http.send(req);
        return JSON.deserializeUntyped(res.getBody());
    }
}