<script setup lang="ts">
import { ref } from 'vue';
</script>

<template>
    <section class="p-4 sm:ml-64 pt-16 sm:pt-4 min-h-screen">
        <div class="grid grid-cols-2 justify-between gap-4 p-4">
        <div class="border flex items-center justify-center rounded-md bg-danger/50 min-h-[100px]">
            <span>graph 1</span>
        </div>
        <div class="border flex items-center justify-center rounded-md bg-danger/50 min-h-[100px]">
            <span>graph 2</span>
        </div>
        </div>

        <div class="grid grid-cols-1 justify-between justify-content-center align-items-center mask gap-4 p-4 d-flex ">
            <div class="table-responsive bg-white">
                <table class="table mb-0">
                    <thead>
                    <tr>
                        <th scope="col">EMPLOYEES</th>
                        <th scope="col">POSITION</th>
                        <th scope="col">CONTACTS</th>
                        <th scope="col">AGE</th>
                        <th scope="col">ADDRESS</th>
                        <th scope="col">SALARY</th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr>
                        <th scope="row" style="color: #666666;">Tiger Nixon</th>
                        <td>System Architect</td>
                        <td>tnixon12@example.com</td>
                        <td>61</td>
                        <td>Edinburgh</td>
                        <td>$320,800</td>
                    </tr>
                    <tr>
                        <th scope="row" style="color: #666666;">Sonya Frost</th>
                        <td>Software Engineer</td>
                        <td>sfrost34@example.com</td>
                        <td>23</td>
                        <td>Edinburgh</td>
                        <td>$103,600</td>
                    </tr>
                    <tr>
                        <th scope="row" style="color: #666666;">Jena Gaines</th>
                        <td>Office Manager</td>
                        <td>jgaines75@example.com</td>
                        <td>30</td>
                        <td>London</td>
                        <td>$90,560</td>
                    </tr>
                    <tr>
                        <th scope="row" style="color: #666666;">Quinn Flynn</th>
                        <td>Support Lead</td>
                        <td>qflyn09@example.com</td>
                        <td>22</td>
                        <td>Edinburgh</td>
                        <td>$342,000</td>
                    </tr>
                    <tr>
                        <th scope="row" style="color: #666666;">Charde Marshall</th>
                        <td>Regional Director</td>
                        <td>cmarshall28@example.com</td>
                        <td>36</td>
                        <td>San Francisco</td>
                        <td>$470,600</td>
                    </tr>
                    <tr>
                        <th scope="row" style="color: #666666;">Haley Kennedy</th>
                        <td>Senior Marketing Designer</td>
                        <td>hkennedy63@example.com</td>
                        <td>43</td>
                        <td>London</td>
                        <td>$313,500</td>
                    </tr>
                    <tr>
                        <th scope="row" style="color: #666666;">Tatyana Fitzpatrick</th>
                        <td>Regional Director</td>
                        <td>tfitzpatrick00@example.com</td>
                        <td>19</td>
                        <td>Warsaw</td>
                        <td>$385,750</td>
                    </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <div class="grid grid-cols-2 justify-between gap-4 p-4">
        <div class="border flex items-center justify-center rounded-md bg-danger/50 min-h-[100px]">
            <span>data</span>
        </div>
        <div class="border flex items-center justify-center rounded-md bg-danger/50 min-h-[100px]">
            <span>data</span>
        </div>
        </div>
    </section>
</template>
