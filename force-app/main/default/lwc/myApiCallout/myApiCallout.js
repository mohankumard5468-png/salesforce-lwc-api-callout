import { LightningElement } from 'lwc';
import getApiData from '@salesforce/apex/MyApiCalloutController.getApiData';

export default class MyApiCallout extends LightningElement {

    data;
    error;

    connectedCallback() {
        this.fetchData();
    }

    fetchData() {
        getApiData()
            .then(result => {
                this.data = JSON.stringify(result, null, 2);
                this.error = undefined;
            })
            .catch(error => {
                this.error = error.body ? error.body.message : JSON.stringify(error);
                this.data = undefined;
            });
    }
}