Get-Process | Where-Object { $_.ProcessName -like '*node*' -or $_.ProcessName -like '*npm*' -or $_.ProcessName -like '*nodemon*' } | Select-Object Id, ProcessName, Path
